// app/api/ai/enhance/route.ts
import { NextRequest } from 'next/server';
import { enhanceWithAI, AIEnhanceRequest } from '@/lib/ai/groq-service';
import { ApiResponse } from '@/lib/utils/api-response';
import { handleError } from '@/lib/utils/error-handler';
import { z } from 'zod';

const enhanceSchema = z.object({
  text: z.string().min(10, 'Text must be at least 10 characters'),
//   context: z.enum(['summary', 'experience', 'project', 'general']),
//   jobTitle: z.string().optional(),
//   industry: z.string().optional(),
});

// Rate limiting (simple in-memory implementation)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10; // requests per window
const RATE_WINDOW = 60 * 1000; // 1 minute

function checkRateLimit(identifier: string): boolean {
  const now = Date.now();
  const userLimit = rateLimitMap.get(identifier);

  if (!userLimit || now > userLimit.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + RATE_WINDOW });
    return true;
  }

  if (userLimit.count >= RATE_LIMIT) {
    return false;
  }

  userLimit.count++;
  return true;
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const identifier = request.headers.get('x-forwarded-for') || 'anonymous';
    if (!checkRateLimit(identifier)) {
      return ApiResponse.error('Rate limit exceeded. Please try again in a minute.', 429);
    }

    const body = await request.json();
    // console.log('bodyyy', body.text)
    const validatedData = enhanceSchema.parse(body);

    const result = await enhanceWithAI(validatedData as AIEnhanceRequest);

    return ApiResponse.success(result, 'Text enhanced successfully');
  } catch (error) {
    console.log('errorwa', error)
    return handleError(error);
  }
}



// app/api/ai/generate-summary/route.ts
// import { generateSummary } from '@/lib/ai/groq-service';

// const summarySchema = z.object({
//   jobTitle: z.string().min(2),
//   yearsOfExperience: z.number().min(0).max(50),
//   skills: z.array(z.string()).min(1),
//   achievements: z.string().optional(),
// });

// export async function POST(request: NextRequest) {
//   try {
//     const identifier = request.headers.get('x-forwarded-for') || 'anonymous';
//     if (!checkRateLimit(identifier)) {
//       return ApiResponse.error('Rate limit exceeded. Please try again in a minute.', 429);
//     }

//     const body = await request.json();
//     const { jobTitle, yearsOfExperience, skills, achievements } = summarySchema.parse(body);

//     const summary = await generateSummary(jobTitle, yearsOfExperience, skills, achievements);

//     return ApiResponse.success({ summary }, 'Summary generated successfully');
//   } catch (error) {
//     return handleError(error);
//   }
// }

// app/api/ai/ats-score/route.ts
// import { optimizeForATS } from '@/lib/ai/groq-service';

// const atsSchema = z.object({
//   resumeText: z.string().min(100),
//   targetJobDescription: z.string().min(50),
// });

// export async function POST(request: NextRequest) {
//   try {
//     const identifier = request.headers.get('x-forwarded-for') || 'anonymous';
//     if (!checkRateLimit(identifier)) {
//       return ApiResponse.error('Rate limit exceeded. Please try again in a minute.', 429);
//     }

//     const body = await request.json();
//     const { resumeText, targetJobDescription } = atsSchema.parse(body);

//     const result = await optimizeForATS(resumeText, targetJobDescription);

//     return ApiResponse.success(result, 'ATS analysis completed');
//   } catch (error) {
//     return handleError(error);
//   }
// }