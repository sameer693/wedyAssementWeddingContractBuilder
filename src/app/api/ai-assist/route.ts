import { NextRequest, NextResponse } from 'next/server';
import { generateContractContent } from '@/lib/contractTemplates';
import { DataStore } from '@/lib/datastore';

function getUserFromSession(request: NextRequest) {
  const sessionCookie = request.cookies.get('session');
  if (!sessionCookie) return null;

  try {
    const sessionData = JSON.parse(Buffer.from(sessionCookie.value, 'base64').toString());
    return DataStore.findUserById(sessionData.userId);
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = getUserFromSession(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { clientName, eventDate, eventVenue, servicePackage, amount } = await request.json();

    // Generate AI-assisted contract content based on vendor type
    const generatedContent = generateContractContent(
      user.vendorType,
      clientName,
      eventDate,
      eventVenue,
      servicePackage,
      amount
    );

    // In a real implementation, this could call OpenAI API for more sophisticated generation
    // For now, we'll use our template-based generation with some simulated AI enhancements

    const aiEnhancements = getAIEnhancements(user.vendorType);
    
    return NextResponse.json({ 
      content: generatedContent,
      suggestions: aiEnhancements
    });
  } catch (error) {
    console.error('AI assist error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

function getAIEnhancements(vendorType: 'photographer' | 'caterer' | 'florist') {
  const enhancements: Record<'photographer' | 'caterer' | 'florist', string[]> = {
    photographer: [
      "Consider adding a clause about weather contingency plans for outdoor shoots",
      "Include specific deliverable timelines (e.g., sneak peeks within 48 hours)",
      "Add terms about social media usage and tagging rights",
      "Consider including equipment backup plans"
    ],
    caterer: [
      "Include allergen disclosure and liability clauses",
      "Add provisions for last-minute guest count changes",
      "Consider seasonal menu substitution policies",
      "Include cleanup and waste disposal responsibilities"
    ],
    florist: [
      "Add seasonal flower availability and substitution clauses",
      "Include delivery window specifications",
      "Consider pollen allergy disclaimers",
      "Add terms about flower preservation and pickup"
    ]
  };

  return enhancements[vendorType] || [];
}