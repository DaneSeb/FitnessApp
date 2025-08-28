import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    const { exerciseName } = await request.json();

    if(!exerciseName) {
        return Response.json(
            { error: "Exercise name is required" },
            { status:404 }
        );
    }

    const prompt=`
    You are a fitness coach.
    You are given an exercise, provide clear instructions on how to perform the exercise, Including if
    any equipment is required. Explain the exercise in detail and for a beginner.

    The exercise name is: ${exerciseName}

    Keep it short and concise. Use markdown formatting,

    Use the following format:

    ## Equipment Required

    ##Instructions

    ### Tips

    ### Variations

    ### Safety

    keep spacing between the heading and the content.

    Always use headings and subheadings.
    `;

    console.log(prompt);

    try {
        const response = await openai.chat.completions.create({
            model:"gpt-4o-mini", //coz it's cheaper ;) - marcus
            messages: [{ role: "user", content: prompt }],
        });

        console.log(response);
        return Response.json({ message: response.choices[0].message.content });
    } catch (error) {
        console.error("Error fetchhing AI guidance:", error);
        return Response.json(
            //actual return code 
            {error:"Error fetching AI guidance"},
            { status:500 }
            //Temporary mock for local testing
            //{ message: `AI message will be loaded here`}, { status:200 }
        );
    }
}