import Anthropic from "@anthropic-ai/sdk";

import build_prompt from "../utils/prompt.js";

import get_confifdence from "../utils/confidece_score.js";

const claude_reply=async(normalized_data)=>{

    try{

        const anthropic=new Anthropic({
            apiKey:process.env.CLAUDE_API_KEY
        });

        const prompt=build_prompt(
            normalized_data
        );

        const response=await anthropic.messages.create({

            model:"claude-sonnet-4-20250514",

            max_tokens:300,

            messages:[
                {
                    role:"user",
                    content:prompt
                }
            ]

        });

        const confidence=get_confifdence(
            normalized_data.query_type,
            normalized_data.message_text
        );

        return{
            reply:response.content[0].text,
            confidence
        };

    }catch(err){

        console.log(err);

        return{
            reply:"unable to generate response",
            confidence:0
        };

    }

};

export default claude_reply;