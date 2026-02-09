// // app/api/ai/generate-bullets/route.ts
// import { NextRequest } from 'next/server';
// import { enhanceWithAI, AIEnhanceRequest } from '@/lib/ai/groq-service';
// import { ApiResponse } from '@/lib/utils/api-response';
// import { handleError } from '@/lib/utils/error-handler';
// import { z } from 'zod';
// import { generateBulletPoints } from '@/lib/ai/groq-service';

// const bulletSchema = z.object({
//   jobTitle: z.string().min(2),
//   company: z.string().min(2),
//   responsibilities: z.string().min(20),
// });

// // Rate limiting (simple in-memory implementation)
// const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
// const RATE_LIMIT = 10; // requests per window
// const RATE_WINDOW = 60 * 1000; // 1 minute

// function checkRateLimit(identifier: string): boolean {
//   const now = Date.now();
//   const userLimit = rateLimitMap.get(identifier);

//   if (!userLimit || now > userLimit.resetTime) {
//     rateLimitMap.set(identifier, { count: 1, resetTime: now + RATE_WINDOW });
//     return true;
//   }

//   if (userLimit.count >= RATE_LIMIT) {
//     return false;
//   }

//   userLimit.count++;
//   return true;
// }

// export async function POST(request: NextRequest) {
//   try {
//     const identifier = request.headers.get('x-forwarded-for') || 'anonymous';
//     if (!checkRateLimit(identifier)) {
//       return ApiResponse.error('Rate limit exceeded. Please try again in a minute.', 429);
//     }

//     const body = await request.json();
//     const { jobTitle, company, responsibilities } = bulletSchema.parse(body);

//     const bulletPoints = await generateBulletPoints(jobTitle, company, responsibilities);

//     return ApiResponse.success({ bulletPoints }, 'Bullet points generated successfully');
//   } catch (error) {
//     return handleError(error);
//   }
// }


import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/utils/api-response';
import { handleError } from '@/lib/utils/error-handler';
import { z } from 'zod';

const enhanceBulletsSchema = z.object({
  bulletPoints: z.array(z.string()),
  position: z.string().optional(),
  company: z.string().optional(),
});

export async function POST(request: NextRequest) {
  console.log('heeeee')
  try {
    const body = await request.json();
    const { bulletPoints, position, company } = enhanceBulletsSchema.parse(body);

    const { default: Groq } = await import('groq-sdk');
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

    const prompt = `You are an expert resume writer. Enhance these job responsibility bullet points to make them more impactful and achievement-oriented.

Current bullet points:
${bulletPoints.map((b, i) => `${i + 1}. ${b}`).join('\n')}

${position ? `Position: ${position}` : ''}
${company ? `Company: ${company}` : ''}

Guidelines:
- Start each bullet with a strong action verb (Led, Developed, Increased, Implemented, Architected, etc.)
- Add quantifiable metrics where logical (numbers, percentages, scale like "500K users", "40% improvement")
- Focus on impact and results, not just tasks
- Keep each bullet concise (one sentence, 15-25 words)
- Use professional, ATS-friendly language
- Maintain the SAME NUMBER of bullet points as provided
- DO NOT add new bullets or remove existing ones

Return ONLY the enhanced bullet points, one per line, without numbering or bullet symbols.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer who creates compelling, achievement-oriented bullet points.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      // model: 'llama-3.1-70b-versatile',
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 600,
    });

    const enhanced = completion.choices[0]?.message?.content?.trim() || '';
    const enhancedBullets = enhanced
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 10);

    return ApiResponse.success(
      { enhancedBullets },
      'Bullet points enhanced successfully'
    );
  } catch (error) {
    return handleError(error);
  }
}