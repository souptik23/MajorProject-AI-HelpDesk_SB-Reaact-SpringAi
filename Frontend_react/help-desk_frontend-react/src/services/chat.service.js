
import axios from 'axios';

const baseUrl = '${BACKEND_DEPLOYED_URL}';

export const sendMessageToServer = async (message  , conversationId)=>{

    const response = await axios.post(`${baseUrl}/helpdesk/answer`,message, {
        headers:{
            "ConversationId": conversationId
        },
    });

    return response.data;
};