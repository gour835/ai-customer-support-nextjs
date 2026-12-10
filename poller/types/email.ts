export interface Email_Message_Props{
    subject?: string,
    from?: string,
    message?: string
}

export interface AI_Email_Message_Props extends Email_Message_Props{
    uid?: number
}
