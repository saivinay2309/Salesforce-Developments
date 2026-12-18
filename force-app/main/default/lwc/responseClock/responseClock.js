import { LightningElement } from 'lwc';
import { caseQueue } from 'c/decisionRules';

export default class ResponseClock extends LightningElement {
    result = caseQueue(6);

    handleChange(event) {
        this.result = caseQueue(Number(event.target.value));
    }
}
