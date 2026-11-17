import { ChatCohere, CohereEmbeddings } from "@langchain/cohere";
import 'dotenv/config'
import { Pinecone } from "@pinecone-database/pinecone";
import { HumanMessage, ToolMessage, AIMessage } from "langchain";

const userInput = "tell me about arav's internship";

const embeddings = new CohereEmbeddings({
    model: "embed-v5.0-fast",
    apiKey: process.env.COHERE_API_KEY
})

const vector = await embeddings.embedQuery(userInput);

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
})

const index = pc.Index({
    name: "rag-practice",
    host: "https://rag-practice-goryl52.svc.aped-4627-b74a.pinecone.io"
})

const result = await index.documents.search({
    topK: 3,
    scoreBy: [
        {
            type: 'dense_vector',
            fields: ['embedding'],
            values: vector
        }
    ],
    includeFields: ['content']
})


const model = new ChatCohere({
    model: 'command-a-03-2025',
    apiKey: process.env.COHERE_API_KEY
})

const messages = [];

messages.push(new HumanMessage(userInput));

messages.push(new ToolMessage({
    content: JSON.stringify(result)
}));

const res = await model.stream(messages);


for await(const chunk of res) {
    process.stdout.write(chunk.text)
    
}


