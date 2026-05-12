import classify from "../services/classify.js";
import normalize from "../services/normalize.js";
import claude_reply from "../services/claude.js";

export const receive_msg=async(req,res)=>{

    try{

        const query_type=classify(req.body.message);

        const normalized_data=normalize(
            req.body,
            query_type
        );

        const ai_response=await claude_reply(
            normalized_data
        );

        res.status(200).json({
            success:true,
            normalized_data,
            ai_reply:ai_response.reply,
            confidence:ai_response.confidence
        });

    }catch(err){

        res.status(500).json({
            success:false,
            error:err.message
        });

    }

}