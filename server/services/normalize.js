import {v4 as uuidv4} from "uuid";

const normalize=(data,query_type)=>{

    return{
        message_id:uuidv4(),
        source:data.source,
        guest_name:data.guest_name,
        message_text:data.message,
        timestamp:data.timestamp,
        booking_ref:data.booking_ref,
        property_id:data.property_id,
        query_type
    };
};

export default normalize;