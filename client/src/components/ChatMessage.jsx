import "../styles/ChatMessage.css";


function ChatMessage({sender,text}){


    return(

        <div className={
            sender==="user"
            ?
            "message user-message"
            :
            "message ai-message"
        }>


            <strong>
                {
                    sender==="user"
                    ?
                    "You"
                    :
                    "AI Assistant"
                }
            </strong>


            <p>
                {text}
            </p>


        </div>

    );

}


export default ChatMessage;