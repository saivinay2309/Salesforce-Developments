# Salesforce Mini Labs
Hari Mohan Sai Vinay Mavuri · Salesforce Platform App Builder

Three small Lightning Web Components for practicing everyday business decisions. Open [the offline demo](preview.html) locally after downloading. It embeds a copy of the JavaScript rules and uses native HTML controls. All scenarios use fictional inputs and make no record changes.

| Component | Try it | Expected result |
| --- | --- | --- |
| Clinic Finder | Change arrival from 10:00 to 16:00 | The 10:30 suggestion changes to waitlist |
| Response Clock | Move from 6 to 8 hours | At risk becomes Escalate |
| Quote Advisor | Move from 20% to 25% | Manager review becomes Director review |

## Run
Use Node 20+ and run `npm test` from this directory. No dependencies are required.

In a fresh Developer Edition or sandbox with Salesforce CLI installed, run

```sh
sf org login web --alias labs
sf project deploy start --source-dir force-app --target-org labs --test-level RunSpecifiedTests --tests DiscountRouteTest --tests CreditReviewerTest
```

In Lightning App Builder, create an App Page, drag the three custom components onto it, save and preview. Each component can be used independently with the shared decisionRules module.

## Flow exercise
The discount project also includes an independent Apex action. Create a Screen Flow with a number input for discount percentage (enter 15 for 15%). Add Recommend Discount Reviewer, map the input, and display the output on a second screen. Debug with 10, 20 and 21. The action returns one recommendation per input in order. It does not submit an approval. The Flow itself is an optional exercise.

## Design limits
Clinic openings are fixed and assume one facility and one local day. Real booking would require fresh availability and conflict checks. The case clock uses a sample deadline without business calendars. Discount thresholds are duplicated in Apex and JavaScript so the demo works offline. Keep both test suites aligned when changing them.
