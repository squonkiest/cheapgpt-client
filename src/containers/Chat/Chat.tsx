import PromptInputBox from "../../components/PromptInputBox/PromptInputBox";
import "./Chat.css"
import {sendRequest} from '../../services/chat'
import { ApiResponse } from "../../types/apiResponse";

export default function Chat() { //TODO: add previous conv
    function onSumbitPrompt(prompt: string){
      sendRequest(prompt).then((Response: ApiResponse) => {
        console.log(Response.response)
      }).catch((error: any) => {
        console.log(error)
      })
    }
    return <div className="chat-container">
              <div className="prompt-box">
                <PromptInputBox onSubmit={onSumbitPrompt}/>
              </div>
            </div>;
}
