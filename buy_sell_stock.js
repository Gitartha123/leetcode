var maxProfit = function(prices) {
    let buyIndex = 0;
    let sellIndex = 1;
    let maxProfitValue = 0;

    while (sellIndex < prices.length) {

        if (prices[buyIndex] < prices[sellIndex]) {

            let profit = prices[sellIndex] - prices[buyIndex];

            if (profit > maxProfitValue) {
                maxProfitValue = profit;
            }

        } else {
            buyIndex = sellIndex;
        }

        sellIndex++;
    }

    return maxProfitValue;
};

console.log(maxProfit([1, 5, 0, 7, 2, 13, 4]));

// You are given an array prices where prices[i] represents the price of a stock on day i.

// You want to maximize your profit by choosing one day to buy a stock and a different future day to sell it.

// Return the maximum profit you can achieve. If no profit is possible, return 0.