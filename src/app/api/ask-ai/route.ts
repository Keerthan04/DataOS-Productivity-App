"use server";

import { db } from "@/db";
import { notes } from "@/db/schema";
import { generateEmbedding, generateAnswer } from "@/lib/ai";
import { cosineDistance, desc, gt, sql } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { question } = await req.json();

    if (!question) {
      return NextResponse.json({ error: "Question is required" }, { status: 400 });
    }

    const questionEmbedding = await generateEmbedding(question);

    if (!questionEmbedding) {
      return NextResponse.json(
        { error: "Failed to generate embedding for question" },
        { status: 500 }
      );
    }

    // Similarity search using cosine distance
    const similarity = sql<number>`1 - (${notes.embedding} <=> ${JSON.stringify(questionEmbedding)})`;
    
    const relevantNotes = await db
      .select({
        title: notes.title,
        content: notes.content,
        similarity: similarity,
      })
      .from(notes)
      .where(gt(similarity, 0.5)) // threshold
      .orderBy(desc(similarity))
      .limit(5);

    if (relevantNotes.length === 0) {
      return NextResponse.json({
        answer: "I couldn't find any relevant notes in your Second Brain to answer that question.",
        sources: []
      });
    }

    const context = relevantNotes
      .map((note) => `Title: ${note.title}\nContent:\n${note.content}`)
      .join("\n\n---\n\n");

    const answer = await generateAnswer(question, context);

    return NextResponse.json({
      answer,
      sources: relevantNotes.map((n) => n.title),
    });
  } catch (error) {
    console.error("Ask AI Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
