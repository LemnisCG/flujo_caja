export class HttpError extends Error {
    constructor(
        readonly statusCode: number,
        message: string
    ) {
        super(message);
    }
}

export class ValidationError extends HttpError {
    constructor(message: string) {
        super(400, message);
        this.name = "ValidationError";
    }
}

export class ConflictError extends HttpError {
    constructor(message: string) {
        super(409, message);
        this.name = "ConflictError";
    }
}

export class NotFoundError extends HttpError {
    constructor(message: string) {
        super(404, message);
        this.name = "NotFoundError";
    }
}

export class AuthError extends HttpError {
    constructor(message: string) {
        super(401, message);
        this.name = "AuthError";
    }
}