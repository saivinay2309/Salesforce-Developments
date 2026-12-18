import { LightningElement } from 'lwc';
import { matchSlot } from 'c/decisionRules';

export default class ClinicFinder extends LightningElement {
    result = matchSlot(600);

    handleChange(event) {
        this.result = matchSlot(Number(event.target.value));
    }
}
