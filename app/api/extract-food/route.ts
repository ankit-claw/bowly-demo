import { NextRequest, NextResponse } from 'next/server';

const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || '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';

export async function POST(req: NextRequest) {
  try {
    const { text, imageUrl } = await req.json();
    
    let content = text;
    let systemPrompt = `You are a nutrition expert. Extract food information and return JSON with:
    - name: food name
    - portion: serving size
    - calories: estimated calories
    - protein_g: protein in grams
    - carbs_g: carbs in grams
    - fat_g: fat in grams
    - fiber_g: fiber in grams
    Be accurate with estimates.`;
    
    if (imageUrl) {
      content = [{ type: 'image_url', image_url: { url: imageUrl } }];
      systemPrompt = `Analyze this food photo. Return JSON with:
      - name: what food is shown
    - portion: estimated serving size
    - calories: estimated calories
    - protein_g: protein in grams
    - carbs_g: carbs in grams
    - fat_g: fat in grams
    - fiber_g: fiber in grams
    Be as accurate as possible from the visual.`;
    }
    
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'anthropic/claude-haiku-4.5',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content }
        ],
        response_format: { type: 'json_object' },
      }),
    });
    
    const data = await response.json();
    
    if (data.error) {
      return NextResponse.json({ error: data.error.message }, { status: 500 });
    }
    
    const result = JSON.parse(data.choices[0].message.content);
    return NextResponse.json(result);
    
  } catch (error) {
    return NextResponse.json({ error: 'Failed to extract food' }, { status: 500 });
  }
}
