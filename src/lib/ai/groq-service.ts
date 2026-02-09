// lib/ai/groq-service.ts
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface AIEnhanceRequest {
  text: string;
  context: 'summary' | 'experience' | 'project' | 'general';
  jobTitle?: string;
  industry?: string;
}

export interface AIEnhanceResponse {
  originalText: string;
  enhancedText: string;
  suggestions?: string[];
}

const PROMPTS = {
  summary: `You are an expert resume writer. Enhance the following professional summary to make it more compelling, professional, and achievement-focused. Keep it concise (2-3 sentences, max 150 words). Focus on:
- Strong action verbs
- Quantifiable achievements where possible
- Industry-specific keywords
- Professional tone

Original summary: {text}

Return only the enhanced summary, no explanations.`,

  experience: `You are an expert resume writer. Enhance the following job experience description to make it more impactful and achievement-oriented. Follow these guidelines:
- Start bullet points with strong action verbs
- Quantify achievements with numbers, percentages, or scale
- Focus on impact and results, not just responsibilities
- Use professional language
- Keep it concise and scannable
- Maintain truthfulness - enhance but don't fabricate

Original description: {text}

Return only the enhanced description, no explanations.`,

  project: `You are an expert resume writer. Enhance the following project description to highlight technical skills and achievements. Focus on:
- Technical depth and complexity
- Impact and results
- Technologies used effectively
- Problem-solving approach
- Keep it professional and concise

Original description: {text}

Return only the enhanced description, no explanations.`,

  general: `You are an expert resume writer. Enhance the following text to make it more professional and impactful for a resume. Keep it concise and achievement-focused.

Original text: {text}

Return only the enhanced text, no explanations.`,
};

export async function enhanceWithAI(request: AIEnhanceRequest): Promise<AIEnhanceResponse> {
  try {
    const { text, context, jobTitle, industry } = request;

    if (!text || text.trim().length === 0) {
      throw new Error('Text is required for enhancement');
    }

    // Get the appropriate prompt
    let prompt = PROMPTS[context] || PROMPTS.general;
    prompt = prompt.replace('{text}', text);

    // Add job title and industry context if provided
    if (jobTitle) {
      prompt += `\n\nJob Title Context: ${jobTitle}`;
    }
    if (industry) {
      prompt += `\n\nIndustry Context: ${industry}`;
    }

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer with 10+ years of experience helping professionals create compelling resumes. You focus on achievement-oriented language, quantifiable results, and ATS-friendly formatting.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile', // Fast and good quality
      temperature: 0.7,
      max_tokens: 500,
      top_p: 1,
    });

    const enhancedText = completion.choices[0]?.message?.content?.trim() || text;

    return {
      originalText: text,
      enhancedText: enhancedText,
    };
  } catch (error: any) {
    console.error('AI Enhancement Error:', error);
    throw new Error(`AI enhancement failed: ${error.message}`);
  }
}

// Alternative: Generate bullet points for experience
export async function generateBulletPoints(
  jobTitle: string,
  company: string,
  responsibilities: string
): Promise<string[]> {
  try {
    const prompt = `Generate 3-5 impactful, achievement-oriented bullet points for a resume based on the following job information:

Job Title: ${jobTitle}
Company: ${company}
Responsibilities: ${responsibilities}

Guidelines:
- Start each bullet with a strong action verb
- Include quantifiable metrics where logical (users, revenue, efficiency, etc.)
- Focus on achievements and impact, not just duties
- Use professional language
- Make them ATS-friendly

Return ONLY the bullet points, one per line, starting with a hyphen.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer specializing in creating compelling bullet points that showcase achievements.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.8,
      max_tokens: 400,
    });

    const response = completion.choices[0]?.message?.content?.trim() || '';
    const bulletPoints = response
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .map((line) => line.replace(/^[-•*]\s*/, '').trim());

    return bulletPoints;
  } catch (error: any) {
    console.error('Bullet Point Generation Error:', error);
    throw new Error(`Bullet point generation failed: ${error.message}`);
  }
}

// Generate professional summary
export async function generateSummary(
  jobTitle: string,
  yearsOfExperience: number,
  skills: string[],
  achievements?: string
): Promise<string> {
  try {
    const prompt = `Generate a compelling professional summary for a resume based on:

Job Title: ${jobTitle}
Years of Experience: ${yearsOfExperience}
Key Skills: ${skills.join(', ')}
${achievements ? `Notable Achievements: ${achievements}` : ''}

Requirements:
- 2-3 sentences maximum
- Highlight unique value proposition
- Include relevant keywords for ATS
- Professional and confident tone
- Focus on impact and expertise

Return ONLY the summary, no explanations.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer who creates compelling professional summaries.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 200,
    });

    return completion.choices[0]?.message?.content?.trim() || '';
  } catch (error: any) {
    console.error('Summary Generation Error:', error);
    throw new Error(`Summary generation failed: ${error.message}`);
  }
}

// Optimize for ATS (Applicant Tracking System)
export async function optimizeForATS(
  resumeText: string,
  targetJobDescription: string
): Promise<{ suggestions: string[]; score: number }> {
  try {
    const prompt = `Analyze this resume against the target job description and provide ATS optimization suggestions:

RESUME:
${resumeText}

TARGET JOB DESCRIPTION:
${targetJobDescription}

Provide:
1. An ATS compatibility score (0-100)
2. 5-7 specific suggestions to improve ATS compatibility
3. Missing keywords that should be added

Format your response as:
Score: [number]
Suggestions:
- [suggestion 1]
- [suggestion 2]
...`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are an ATS (Applicant Tracking System) expert who helps optimize resumes for automated screening.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.5,
      max_tokens: 600,
    });

    const response = completion.choices[0]?.message?.content?.trim() || '';
    
    // Parse response
    const scoreMatch = response.match(/Score:\s*(\d+)/);
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 70;

    const suggestions = response
      .split('\n')
      .filter((line) => line.trim().startsWith('-'))
      .map((line) => line.replace(/^[-•*]\s*/, '').trim());

    return {
      score,
      suggestions,
    };
  } catch (error: any) {
    console.error('ATS Optimization Error:', error);
    throw new Error(`ATS optimization failed: ${error.message}`);
  }
}