export class ServiceError extends Error {
    code;
    constructor(code, message) {
        super(message);
        this.code = code;
    }
}
export class DocumentNotFoundError extends ServiceError {
    constructor(id) {
        super(404, `No user found with id ${id}`);
    }
}
//# sourceMappingURL=errors.js.map