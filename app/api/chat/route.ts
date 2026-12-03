
import { NextResponse } from "next/server";

function getFreeReply(message: string): string {
  const text = message.toLowerCase();

  if (/^(hello|hi|hey|good morning|good afternoon|good evening)\b/.test(text)) {
    return "Hello! Welcome to SamgroTech AI. I'm your free development assistant, built by SamgroTech Solutions. I can help you explore programming, technology, business ideas and research. What would you like us to work on?";
  }

  if (
    text.includes("who are you") ||
    text.includes("what are you")
  ) {
    return "I am SamgroTech AI, an assistant developed by SamgroTech Solutions. This free version uses built-in response logic to help with basic technology, programming and business questions. We are continuing to expand my capabilities.";
  }

  if (
    text.includes("javascript") ||
    text.includes("typescript") ||
    text.includes("programming") ||
    text.includes("write code") ||
    text.includes("debug")
  ) {
    return "PROGRAMMING ASSISTANCE\n\nI can help you with programming concepts and development tasks.\n\nHere are some areas we can explore:\n\n1. JavaScript and TypeScript\n2. React and Next.js\n3. HTML and CSS\n4. Python programming\n5. Debugging and error explanations\n\nTell me what you are building, paste the code or share the error message, and I'll help you work through it.";
  }

  if (
    text.includes("business") ||
    text.includes("marketing") ||
    text.includes("customers") ||
    text.includes("grow my business")
  ) {
    return "BUSINESS ASSISTANCE\n\nA business can grow by solving real customer problems.\n\nHere are five practical starting points:\n\n1. Identify a specific customer problem.\n2. Create a service that solves it.\n3. Find your first customers through personal networks and referrals.\n4. Deliver reliable service and request feedback.\n5. Reinvest early earnings into improving the business.\n\nWhat business challenge would you like to work on?";
  }

  if (
    text.includes("research") ||
    text.includes("explain") ||
    text.includes("meaning") ||
    text.includes("what is")
  ) {
    return "RESEARCH AND LEARNING\n\nI can help break down topics into simpler explanations, identify important concepts and organise research questions.\n\nPlease tell me the specific topic you want to understand. I'll help you structure your learning step by step.";
  }

  if (
    text.includes("samgrotech") ||
    text.includes("website") ||
    text.includes("next.js") ||
    text.includes("nextjs")
  ) {
    return "SAMGROTECH DEVELOPMENT\n\nLet's continue building your SamgroTech projects.\n\nI can guide you through:\n\n1. Next.js application development\n2. Website design and improvements\n3. API development\n4. Database planning\n5. Testing and troubleshooting\n\nDescribe the feature you want to build or the problem you are facing.";
  }

  if (
    text.includes("help") ||
    text.includes("what can you do")
  ) {
    return "I am SamgroTech AI. In this free version, I can provide guided assistance with:\n\n• Programming and web development\n• Technology concepts\n• Business planning\n• Research and learning\n• Project planning and troubleshooting\n\nChoose a topic or describe your task, and let's get started.";
  }

  return "Thank you for your message!\n\nI'm SamgroTech AI, currently running in free assistant mode. I don't yet have a connected language model for open-ended answers.\n\nPlease give me a little more detail about your task. I can currently help with guided programming, business, technology and research topics.";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (message.length > 4000) {
      return NextResponse.json(
        { error: "Your message is too long. Maximum is 4,000 characters." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      reply: getFreeReply(message.trim()),
      mode: "free",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your message." },
      { status: 500 }
    );
  }
}
