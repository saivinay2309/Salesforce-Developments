public with sharing class DiscountRoute {
    @InvocableMethod(label='Recommend Discount Reviewer')
    public static List<String> recommend(List<Decimal> percentages) {
        List<String> routes = new List<String>();
        for (Decimal pct : percentages) {
            if (pct == null || pct < 0 || pct > 100) {
                routes.add('Invalid discount');
            } else if (pct > 20) {
                routes.add('Director review');
            } else if (pct > 10) {
                routes.add('Manager review');
            } else {
                routes.add('Within rep authority');
            }
        }
        return routes;
    }
}
