import { expect } from 'chai';
import ErrorRepository from '../src/ErrorRepository';

describe('ErrorRepository Class', function () {
    let repo;

    beforeEach(function () {
        repo = new ErrorRepository();
    });

    describe('#translate', function () {
        it('should return proper description for known codes', function () {
            expect(repo.translate(1001)).to.equal('Authentication failure');
            expect(repo.translate(1002)).to.equal('Database connection issue');
            expect(repo.translate(1003)).to.equal('User not found');
        });

        it('should return Unknown error for unknown codes', function () {
            expect(repo.translate(-1)).to.equal('Unknown error');
            expect(repo.translate(9999)).to.equal('Unknown error');
        });
    });
});