import MsgForm from "./components/msg_form";
import "./index.css";

const App=()=>{

    return(
        <div className="app">

            <div className="container">

                <h1 className="title">
                    Nistula Guest Handler
                </h1>

                <p className="subtitle">
                    AI powered guest message assistant
                </p>

                <div className="content">

                    <MsgForm/>

                </div>

            </div>

        </div>
    );
};

export default App;