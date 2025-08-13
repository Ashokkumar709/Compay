const chai = require('chai');
const expect = chai.expect;
const solution = require('./solution');

describe('Weekday Aggregation Solution', () => {
    it('Example 1', () => {
        const input = {
            '2020-01-01': 4, '2020-01-02': 4, '2020-01-03': 6,
            '2020-01-04': 8, '2020-01-05': 2, '2020-01-06': -6,
            '2020-01-07': 2, '2020-01-08': -2
        };
        const expected = { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 };
        expect(solution(input)).to.deep.equal(expected);
    });

    it('Example 2', () => {
        const input = {
            '2020-01-01': 6, '2020-01-04': 12,
            '2020-01-05': 14, '2020-01-06': 2, '2020-01-07': 4
        };
        const expected = { Mon: 2, Tue: 4, Wed: 6, Thu: 5, Fri: 8, Sat: 12, Sun: 14 };
        expect(solution(input)).to.deep.equal(expected);
    });

    it('All weekdays present', () => {
        const input = {
            '2020-01-06': 1, '2020-01-07': 2, '2020-01-08': 3,
            '2020-01-09': 4, '2020-01-10': 5, '2020-01-11': 6, '2020-01-12': 7
        };
        const expected = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
        expect(solution(input)).to.deep.equal(expected);
    });

    it('Single date input', () => {
        const input = { '2020-01-06': 10 };
        const result = solution(input);
        expect(result.Mon).to.equal(10);
        expect(Object.keys(result).length).to.equal(7);
    });
});
