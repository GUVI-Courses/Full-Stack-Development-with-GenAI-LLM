import documents from "./knowledgeBase.js";

function cosineSimilarity(vector1, vector2){
    let dotProduct = 0;
    let magnitude1 = 0;
    let magnitude2 = 0;
    for(let i = 0; i < vector1.length; i++){
        dotProduct += vector1[i]*vector2[i];
        magnitude1 += vector1[i]*vector1[i];
        magnitude2 += vector2[i]*vector2[i];
    }

    magnitude1 = Math.sqrt(magnitude1);
    magnitude2 = Math.sqrt(magnitude2);

    return dotProduct / (magnitude1 * magnitude2);
}

export function retrieveDocument(queryEmbedding){
    let bestMatch = documents[0];
    let highestScore = cosineSimilarity(
        queryEmbedding,
        documents[0].embedding
    );

    for(let i = 1; i< documents.length; i++){
        const score = cosineSimilarity(
            queryEmbedding,
            documents[i].embedding
        );

        if(score > highestScore){
            highestScore = score;
            bestMatch = documents[i];
        }
    }

    return bestMatch;
}