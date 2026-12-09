import { describe, expect, it } from "vitest";
import {
  type ChatMessage,
  chatTitle,
  conversationMarkdown,
  errorForStatus,
  modelLabel,
  parseAnswer,
  parseInline,
  parseSources,
  passRate,
  saveChat,
  sitePath,
  splitFollowUps,
  splitSignature,
  trimHistory,
} from "./assistant";

const user = (content: string): ChatMessage => ({ role: "user", content });
const assistant = (content: string): ChatMessage => ({ role: "assistant", content });

describe("trimHistory", () => {
  it("keeps a short conversation as it is", () => {
    const messages = [user("Hi"), assistant("Hello"), user("Skills?")];
    expect(trimHistory(messages)).toEqual(messages);
  });

  it("keeps at most the last 10 messages, starting with a visitor message", () => {
    const messages = Array.from({ length: 13 }, (_, i) =>
      i % 2 ? assistant(`a${i}`) : user(`u${i}`),
    );
    const trimmed = trimHistory(messages);
    expect(trimmed.length).toBeLessThanOrEqual(10);
    expect(trimmed[0].role).toBe("user");
    expect(trimmed.at(-1)).toEqual(messages.at(-1));
  });

  it("drops the oldest messages beyond 6,000 characters", () => {
    const long = "x".repeat(1000);
    const messages = [
      user(long),
      assistant(long),
      user(long),
      assistant(long),
      user(long),
      assistant(long),
      user("Last?"),
    ];
    const trimmed = trimHistory(messages);
    expect(trimmed.reduce((sum, m) => sum + m.content.length, 0)).toBeLessThanOrEqual(6000);
    expect(trimmed[0].role).toBe("user");
    expect(trimmed.at(-1)).toEqual(user("Last?"));
  });

  it("sends answers without their follow-up questions", () => {
    expect(
      trimHistory([user("Hi"), assistant("Hello.\n\n>> Skills? | Projects?"), user("Skills?")]),
    ).toEqual([user("Hi"), assistant("Hello."), user("Skills?")]);
  });

  it("sends each answer's signature back with it", () => {
    const signed = { ...assistant("Hello.\n>> Skills?"), signature: "sig" };
    expect(trimHistory([user("Hi"), signed, user("Skills?")])).toEqual([
      user("Hi"),
      { role: "assistant", content: "Hello.", signature: "sig" },
      user("Skills?"),
    ]);
  });
});

describe("splitSignature", () => {
  it("separates the answer from the signature that ends it", () => {
    expect(splitSignature("At IGT.\n>> Since when?\u001eabc_-1")).toEqual({
      text: "At IGT.\n>> Since when?",
      signature: "abc_-1",
    });
  });

  it("hides the separator while the signature is still arriving", () => {
    expect(splitSignature("At IGT.\u001e")).toEqual({ text: "At IGT.", signature: undefined });
    expect(splitSignature("At I")).toEqual({ text: "At I" });
  });
});

describe("splitFollowUps", () => {
  it("turns the last line into at most three questions", () => {
    expect(
      splitFollowUps("He works at IGT.\n\n>> What does he build? | Since when? | Remote? | More?"),
    ).toEqual({
      text: "He works at IGT.",
      followUps: ["What does he build?", "Since when?", "Remote?"],
    });
  });

  it("removes a marker the model repeats before each question", () => {
    expect(splitFollowUps("He works at IGT.\n>> Since when? | >> Remote?").followUps).toEqual([
      "Since when?",
      "Remote?",
    ]);
  });

  it("hides a follow-up line that is still streaming in", () => {
    expect(splitFollowUps("He works at IGT.\n>")).toEqual({
      text: "He works at IGT.",
      followUps: [],
    });
  });

  it("leaves answers without follow-ups as they are", () => {
    expect(splitFollowUps("He works at IGT.")).toEqual({ text: "He works at IGT.", followUps: [] });
  });
});

describe("sitePath", () => {
  it("returns the path of links to this site and nothing for other sites", () => {
    expect(sitePath("https://akoskappel.dev/projects/skysense#stack")).toBe(
      "/projects/skysense#stack",
    );
    expect(sitePath("https://github.com/AkosKappel")).toBeUndefined();
    expect(sitePath("https://akoskappel.dev.evil.example/x")).toBeUndefined();
  });
});

describe("errorForStatus", () => {
  it.each([
    [429, "rateLimited"],
    [503, "busy"],
    [403, "botCheck"],
    [400, "failed"],
    [500, "failed"],
  ] as const)("maps %i to %s", (status, error) => {
    expect(errorForStatus(status)).toBe(error);
  });
});

describe("parseInline", () => {
  it("finds bold text, Markdown links and bare HTTPS links", () => {
    expect(
      parseInline(
        "He works at **IGT** ([site](https://igt.sk)), see https://akoskappel.dev/contact.",
      ),
    ).toEqual([
      { type: "text", text: "He works at " },
      { type: "bold", text: "IGT" },
      { type: "text", text: " (" },
      { type: "link", text: "site", href: "https://igt.sk" },
      { type: "text", text: "), see " },
      { type: "link", text: "akoskappel.dev/contact", href: "https://akoskappel.dev/contact" },
      { type: "text", text: "." },
    ]);
  });

  it("leaves link-shaped text that is not a valid URL as plain text", () => {
    expect(parseInline("See https://a[b and [x](https://a[b)")).toEqual([
      { type: "text", text: "See " },
      { type: "text", text: "https://a[b" },
      { type: "text", text: " and " },
      { type: "text", text: "[x](https://a[b)" },
    ]);
  });

  it("leaves links that are not HTTPS as plain text", () => {
    expect(parseInline("[click](javascript:alert(1)) or http://x.example")).toEqual([
      { type: "text", text: "[click](javascript:alert(1)) or http://x.example" },
    ]);
  });
});

describe("parseAnswer", () => {
  it("splits paragraphs and lists", () => {
    const answer = "He speaks:\n\n- Slovak\n- Hungarian\n\n1. First\n2. Second\nThanks!";
    expect(parseAnswer(answer)).toEqual([
      { type: "paragraph", content: [{ type: "text", text: "He speaks:" }] },
      {
        type: "list",
        ordered: false,
        items: [[{ type: "text", text: "Slovak" }], [{ type: "text", text: "Hungarian" }]],
      },
      {
        type: "list",
        ordered: true,
        items: [[{ type: "text", text: "First" }], [{ type: "text", text: "Second" }]],
      },
      { type: "paragraph", content: [{ type: "text", text: "Thanks!" }] },
    ]);
  });

  it("turns headings into plain paragraphs and keeps text without markup as it is", () => {
    expect(parseAnswer("## Projects\nSkySense")).toEqual([
      { type: "paragraph", content: [{ type: "text", text: "Projects SkySense" }] },
    ]);
  });
});

describe("parseSources", () => {
  it("reads the encoded header and ignores anything unexpected", () => {
    const sources = [{ path: "/projects/pokedex", title: "Pokédex" }];
    expect(parseSources(encodeURIComponent(JSON.stringify(sources)))).toEqual(sources);
    expect(parseSources(null)).toEqual([]);
    expect(parseSources("%E0%A4%A")).toEqual([]);
    expect(
      parseSources(encodeURIComponent(JSON.stringify([{ path: "https://x.example", title: "X" }]))),
    ).toEqual([]);
  });
});

describe("trimHistory in recruiter mode", () => {
  it("replaces a pasted job description with a short note", () => {
    const history = trimHistory([
      { role: "user", content: "x".repeat(5000), mode: "recruiter" },
      assistant("Good fit."),
      user("Remote?"),
    ]);
    expect(history[0].content).toBe("(I pasted a job description to compare with his portfolio.)");
    expect(history).toHaveLength(3);
  });
});

describe("eval results", () => {
  it("names models by their short name and provider", () => {
    expect(modelLabel("groq/openai/gpt-oss-120b")).toBe("gpt-oss-120b (Groq)");
    expect(modelLabel("workers-ai/@cf/google/gemma-4-26b-a4b-it")).toBe(
      "gemma-4-26b-a4b-it (Workers AI)",
    );
    expect(modelLabel("openrouter/nvidia/nemotron-3.5-lightning:free")).toBe(
      "nemotron-3.5-lightning (OpenRouter)",
    );
  });

  it("rates only answered questions", () => {
    const result = { model: "m", cases: 34, answered: 30, passed: 27, errors: 4, followUps: 30 };
    expect(passRate(result)).toBe(90);
    expect(passRate({ ...result, answered: 0, passed: 0 })).toBeUndefined();
  });
});

describe("conversationMarkdown", () => {
  it("writes each turn with the model and full source links, without follow-ups", () => {
    const labels = {
      title: "Ask about Ákos",
      you: "You",
      assistant: "Assistant",
      jobDescription: "Job description",
      sources: "Sources",
    };
    const markdown = conversationMarkdown(
      [
        { role: "user", content: "Where does he work?" },
        {
          role: "assistant",
          content: "At **IGT Systems**.\n>> Since when? | What does he build?",
          model: "groq/openai/gpt-oss-120b",
          sources: [{ path: "/experience", title: "Experience" }],
        },
        { role: "user", content: "React developer\nRemote", mode: "recruiter" },
      ],
      labels,
    );
    expect(markdown).toBe(
      [
        "# Ask about Ákos",
        "",
        "**You:** Where does he work?",
        "",
        "---",
        "",
        "**Assistant** · gpt-oss-120b (Groq)",
        "",
        "At **IGT Systems**.",
        "",
        "Sources: [Experience](https://akoskappel.dev/experience)",
        "",
        "---",
        "",
        "**Job description:**",
        "",
        "> React developer",
        "> Remote",
        "",
      ].join("\n"),
    );
  });
});

describe("saveChat", () => {
  const turns = (count: number) =>
    Array.from({ length: count }, (_, index) => ({
      role: index % 2 ? ("assistant" as const) : ("user" as const),
      content: `turn ${index}`,
    }));

  it("puts a chat with a new message first and titles it from the first question", () => {
    const chats = saveChat(
      [{ id: "old", title: "Old", updated: 1, turns: turns(2) }],
      "new",
      turns(1),
      5,
    );
    expect(chats.map((chat) => [chat.id, chat.title, chat.updated])).toEqual([
      ["new", "turn 0", 5],
      ["old", "Old", 1],
    ]);
  });

  it("updates a chat in place when only a rating changed", () => {
    const chats = [
      { id: "a", title: "A", updated: 2, turns: turns(2) },
      { id: "b", title: "B", updated: 1, turns: turns(2) },
    ];
    const rated = turns(2).map((turn, index) =>
      index === 1 ? { ...turn, rating: "up" as const } : turn,
    );
    const saved = saveChat(chats, "b", rated, 9);
    expect(saved.map((chat) => [chat.id, chat.updated])).toEqual([
      ["a", 2],
      ["b", 1],
    ]);
    expect(saved[1].turns[1].rating).toBe("up");
  });

  it("shortens long titles to their first line", () => {
    expect(chatTitle([{ role: "user", content: `${"a".repeat(70)}\nsecond line` }])).toBe(
      `${"a".repeat(60)}…`,
    );
  });
});
