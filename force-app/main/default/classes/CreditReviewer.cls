public with sharing class CreditReviewer {
    @InvocableMethod(label='Find credit review queue')
    public static List<String> recommend(List<Decimal> amounts) {
        List<Credit_Rule__mdt> rules = [
            SELECT Floor__c, Queue_Key__c FROM Credit_Rule__mdt
            WHERE Floor__c != null ORDER BY Floor__c DESC, DeveloperName
        ];
        return evaluate(amounts, rules);
    }

    @TestVisible
    private static List<String> evaluate(List<Decimal> amounts, List<Credit_Rule__mdt> rules) {
        List<String> result = new List<String>();
        for (Decimal amount : amounts) {
            String queueKey = null;
            if (amount != null && amount >= 0 && amount == amount.setScale(2)) {
                for (Credit_Rule__mdt rule : rules) {
                    if (amount >= rule.Floor__c) {
                        queueKey = rule.Queue_Key__c;
                        break;
                    }
                }
            }
            result.add(String.isBlank(queueKey) ? 'MANUAL_REVIEW' : queueKey);
        }
        return result;
    }
}
