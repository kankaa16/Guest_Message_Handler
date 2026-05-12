const classify=(message)=>{

    const text=message.toLowerCase();

    if(text.includes("available"))
        return "pre_sales_availability";

    if(
        text.includes("rate")||
        text.includes("price")
    )
        return "pre_sales_pricing";

    if(
        text.includes("wifi")||
        text.includes("check in")
    )
        return "post_sales_checkin";

    if(
        text.includes("airport")||
        text.includes("early")
    )
        return "special_request";

    if(
        text.includes("not working")||
        text.includes("bad")||
        text.includes("complaint")
    )
        return "complaint";

    return "general_enquiry";
};

export default classify;