import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (text) => {
    return sanitizedHtml(text,{
        allowedTags : [],
        allowedAttributes : {}
    }).trim()
}

export default sanitizeOutput
