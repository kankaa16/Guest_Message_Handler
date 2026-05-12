import {useState} from "react";
import API from "../services/api";

const MsgForm=()=>{

    const [form_data,set_form_data]=useState({
        source:"whatsapp",
        guest_name:"",
        message:"",
        timestamp:"",
        booking_ref:"",
        property_id:"villa-b1"
    });

    const [response,set_response]=useState(null);

    const handle_change=(e)=>{
        set_form_data({
            ...form_data,
            [e.target.name]:e.target.value
        });
    };

    const handle_submit=async(e)=>{
        e.preventDefault();

        try{

            const res=await API.post(
                "/webhook/message",
                form_data
            );

            set_response(res.data);

        }catch(err){
            console.log(err);
        }
    };

    return(
        <>

            <div className="form_card">

                <h2 className="card_title">
                    guest message
                </h2>

                <form onSubmit={handle_submit}>

                    <div className="input_group">
                        <label>source</label>

                        <select
                            name="source"
                            onChange={handle_change}
                        >
                            <option>whatsapp</option>
                            <option>instagram</option>
                            <option>airbnb</option>
                            <option>booking_com</option>
                            <option>direct</option>
                        </select>
                    </div>

                    <div className="input_group">
                        <label>guest name</label>

                        <input
                            type="text"
                            name="guest_name"
                            placeholder="rahul sharma"
                            onChange={handle_change}
                        />
                    </div>

                    <div className="input_group">
                        <label>message</label>

                        <textarea
                            name="message"
                            placeholder="is the villa available from april 20-24?"
                            onChange={handle_change}
                        />
                    </div>

                    <div className="input_group">
                        <label>booking ref</label>

                        <input
                            type="text"
                            name="booking_ref"
                            placeholder="NIS-2024-0891"
                            onChange={handle_change}
                        />
                    </div>

                    <div className="input_group">
                        <label>timestamp</label>

                        <input
                            type="text"
                            name="timestamp"
                            placeholder="2026-05-05T10:30:00Z"
                            onChange={handle_change}
                        />
                    </div>

                    <button className="submit_btn">
                        generate ai reply
                    </button>

                </form>

            </div>

            <div className="response_card">

                <h2 className="card_title">
                    ai response
                </h2>

                {
                    response?(
                        <div className="response_box">
                            {
    response?(
        <div className="response_box">

            <div className="response_item">
                <span className="label">
                    query type
                </span>

                <p className="value">
                    {response.normalized_data.query_type}
                </p>
            </div>

            <div className="response_item">
                <span className="label">
                    confidence
                </span>

                <p className="value">
                    {response.confidence}
                </p>
            </div>

            <div className="response_item">
                <span className="label">
                    ai drafted reply
                </span>

                <p className="reply_text">
                    {response.ai_reply}
                </p>
            </div>

        </div>
    ):(
        <p className="empty_text">
            generated response will appear here
        </p>
    )
}
                        </div>
                    ):(
                        <p className="empty_text">
                            generated response will appear here
                        </p>
                    )
                }

            </div>

        </>
    );
};

export default MsgForm;