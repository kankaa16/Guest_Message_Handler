const get_confidence=(normalized_data,ai_reply)=>{

    let score=0.5;

    const message=normalized_data.message_text?.toLowerCase()||"";

    const query_type=normalized_data.query_type;

    //on the basis of query clarity ie how well user defined the ques?
    if(message.length>15)
        score+=0.1;

    if(message.includes("?"))
        score+=0.05;

    
    //classification confidence

    if(query_type!=="general_enquiry")
        score+=0.15;

    //based on strong matched keywords

    const strong_keywords=[
        "available",
        "rate",
        "price",
        "wifi",
        "check in",
        "airport",
        "pool",
        "booking"
    ];

    let keyword_matches=0;

    strong_keywords.forEach((word)=>{

        if(message.includes(word))
            keyword_matches++;

    });

    score+=keyword_matches*0.03;

    //ai response quality ie how well defined it is on the basis of length!

    if(ai_reply.length>80)
        score+=0.07;

    if(
        ai_reply.toLowerCase().includes(
            normalized_data.guest_name?.toLowerCase()||""
        )
    )
        score+=0.05;

    //for vague msgs

    const vague_words=[
        "hi",
        "hello",
        "okay",
        "hmm"
    ];

    vague_words.forEach((word)=>{

        if(message===word)
            score-=0.2;

    });

    //final scoring for handling edge cases too
 
    if(score>0.99)
        score=0.99;

    if(score<0.4)
        score=0.4;

    return Number(
        score.toFixed(2)
    );

};

export default get_confidence;