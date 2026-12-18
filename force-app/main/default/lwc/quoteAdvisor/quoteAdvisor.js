import { LightningElement } from 'lwc';
import { dealReview } from 'c/decisionRules';

export default class QuoteAdvisor extends LightningElement {
    result = dealReview(15);

    handleChange(event) {
        this.result = dealReview(Number(event.target.value));
    }
}
