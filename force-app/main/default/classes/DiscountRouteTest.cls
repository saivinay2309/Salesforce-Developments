@IsTest
private class DiscountRouteTest {
    @IsTest static void routesInInputOrder() {
        System.assertEquals(new List<String>{
            'Invalid discount','Within rep authority','Manager review',
            'Manager review','Director review','Invalid discount','Invalid discount'
        }, DiscountRoute.recommend(new List<Decimal>{null,10,10.5,20,21,-1,101}));
    }
}
