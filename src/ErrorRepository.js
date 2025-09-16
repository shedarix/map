export default class ErrorRepository {
    constructor() {
        this.errors = new Map([
            [1001, 'Authentication failure'],
            [1002, 'Database connection issue'],
            [1003, 'User not found'],
            [1004, 'File upload failed'],
            [1005, 'Access denied'],
        ]);
    }

    translate(code) {
        return this.errors.get(code) || 'Unknown error';
    }
}