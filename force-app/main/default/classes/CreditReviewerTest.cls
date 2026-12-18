@IsTest
private class CreditReviewerTest {
    @IsTest static void usesConfiguredFloors() {
        List<Credit_Rule__mdt> fixtures = new List<Credit_Rule__mdt>{
            new Credit_Rule__mdt(Floor__c=100,Queue_Key__c='Senior'),
            new Credit_Rule__mdt(Floor__c=0,Queue_Key__c='Standard')
        };
        System.assertEquals(new List<String>{'Standard','Senior','MANUAL_REVIEW','MANUAL_REVIEW','MANUAL_REVIEW'},
            CreditReviewer.evaluate(new List<Decimal>{99.99,100,null,-1,0.001},fixtures));
        System.assertEquals('MANUAL_REVIEW', CreditReviewer.evaluate(new List<Decimal>{2},new List<Credit_Rule__mdt>())[0]);
    }
    @IsTest static void bulkAction() {
        List<Decimal> inputs = new List<Decimal>();
        for (Integer i=0; i<200; i++) inputs.add(i);
        System.assertEquals(200,CreditReviewer.recommend(inputs).size());
    }
}
