/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 8598.0, "minX": 0.0, "maxY": 505140.0, "series": [{"data": [[0.0, 8598.0], [0.1, 8598.0], [0.2, 8598.0], [0.3, 8598.0], [0.4, 8598.0], [0.5, 8598.0], [0.6, 8598.0], [0.7, 8598.0], [0.8, 8598.0], [0.9, 8598.0], [1.0, 8598.0], [1.1, 8598.0], [1.2, 8598.0], [1.3, 8598.0], [1.4, 9116.0], [1.5, 9116.0], [1.6, 9116.0], [1.7, 9116.0], [1.8, 9116.0], [1.9, 9116.0], [2.0, 9116.0], [2.1, 9116.0], [2.2, 9116.0], [2.3, 9116.0], [2.4, 9116.0], [2.5, 9116.0], [2.6, 9116.0], [2.7, 9924.0], [2.8, 9924.0], [2.9, 9924.0], [3.0, 9924.0], [3.1, 9924.0], [3.2, 9924.0], [3.3, 9924.0], [3.4, 9924.0], [3.5, 9924.0], [3.6, 9924.0], [3.7, 9924.0], [3.8, 9924.0], [3.9, 9924.0], [4.0, 12064.0], [4.1, 12064.0], [4.2, 12064.0], [4.3, 12064.0], [4.4, 12064.0], [4.5, 12064.0], [4.6, 12064.0], [4.7, 12064.0], [4.8, 12064.0], [4.9, 12064.0], [5.0, 12064.0], [5.1, 12064.0], [5.2, 12064.0], [5.3, 12306.0], [5.4, 12306.0], [5.5, 12306.0], [5.6, 12306.0], [5.7, 12306.0], [5.8, 12306.0], [5.9, 12306.0], [6.0, 12306.0], [6.1, 12306.0], [6.2, 12306.0], [6.3, 12306.0], [6.4, 12306.0], [6.5, 12306.0], [6.6, 12922.0], [6.7, 12922.0], [6.8, 12922.0], [6.9, 12922.0], [7.0, 12922.0], [7.1, 12922.0], [7.2, 12922.0], [7.3, 12922.0], [7.4, 12922.0], [7.5, 12922.0], [7.6, 12922.0], [7.7, 12922.0], [7.8, 12922.0], [7.9, 13582.0], [8.0, 13582.0], [8.1, 13582.0], [8.2, 13582.0], [8.3, 13582.0], [8.4, 13582.0], [8.5, 13582.0], [8.6, 13582.0], [8.7, 13582.0], [8.8, 13582.0], [8.9, 13582.0], [9.0, 13582.0], [9.1, 13582.0], [9.2, 13582.0], [9.3, 13950.0], [9.4, 13950.0], [9.5, 13950.0], [9.6, 13950.0], [9.7, 13950.0], [9.8, 13950.0], [9.9, 13950.0], [10.0, 13950.0], [10.1, 13950.0], [10.2, 13950.0], [10.3, 13950.0], [10.4, 13950.0], [10.5, 13950.0], [10.6, 14888.0], [10.7, 14888.0], [10.8, 14888.0], [10.9, 14888.0], [11.0, 14888.0], [11.1, 14888.0], [11.2, 14888.0], [11.3, 14888.0], [11.4, 14888.0], [11.5, 14888.0], [11.6, 14888.0], [11.7, 14888.0], [11.8, 14888.0], [11.9, 15265.0], [12.0, 15265.0], [12.1, 15265.0], [12.2, 15265.0], [12.3, 15265.0], [12.4, 15265.0], [12.5, 15265.0], [12.6, 15265.0], [12.7, 15265.0], [12.8, 15265.0], [12.9, 15265.0], [13.0, 15265.0], [13.1, 15265.0], [13.2, 15918.0], [13.3, 15918.0], [13.4, 15918.0], [13.5, 15918.0], [13.6, 15918.0], [13.7, 15918.0], [13.8, 15918.0], [13.9, 15918.0], [14.0, 15918.0], [14.1, 15918.0], [14.2, 15918.0], [14.3, 15918.0], [14.4, 15918.0], [14.5, 15966.0], [14.6, 15966.0], [14.7, 15966.0], [14.8, 15966.0], [14.9, 15966.0], [15.0, 15966.0], [15.1, 15966.0], [15.2, 15966.0], [15.3, 15966.0], [15.4, 15966.0], [15.5, 15966.0], [15.6, 15966.0], [15.7, 15966.0], [15.8, 16817.0], [15.9, 16817.0], [16.0, 16817.0], [16.1, 16817.0], [16.2, 16817.0], [16.3, 16817.0], [16.4, 16817.0], [16.5, 16817.0], [16.6, 16817.0], [16.7, 16817.0], [16.8, 16817.0], [16.9, 16817.0], [17.0, 16817.0], [17.1, 16817.0], [17.2, 18297.0], [17.3, 18297.0], [17.4, 18297.0], [17.5, 18297.0], [17.6, 18297.0], [17.7, 18297.0], [17.8, 18297.0], [17.9, 18297.0], [18.0, 18297.0], [18.1, 18297.0], [18.2, 18297.0], [18.3, 18297.0], [18.4, 18297.0], [18.5, 18906.0], [18.6, 18906.0], [18.7, 18906.0], [18.8, 18906.0], [18.9, 18906.0], [19.0, 18906.0], [19.1, 18906.0], [19.2, 18906.0], [19.3, 18906.0], [19.4, 18906.0], [19.5, 18906.0], [19.6, 18906.0], [19.7, 18906.0], [19.8, 19277.0], [19.9, 19277.0], [20.0, 19277.0], [20.1, 19277.0], [20.2, 19277.0], [20.3, 19277.0], [20.4, 19277.0], [20.5, 19277.0], [20.6, 19277.0], [20.7, 19277.0], [20.8, 19277.0], [20.9, 19277.0], [21.0, 19277.0], [21.1, 20267.0], [21.2, 20267.0], [21.3, 20267.0], [21.4, 20267.0], [21.5, 20267.0], [21.6, 20267.0], [21.7, 20267.0], [21.8, 20267.0], [21.9, 20267.0], [22.0, 20267.0], [22.1, 20267.0], [22.2, 20267.0], [22.3, 20267.0], [22.4, 22370.0], [22.5, 22370.0], [22.6, 22370.0], [22.7, 22370.0], [22.8, 22370.0], [22.9, 22370.0], [23.0, 22370.0], [23.1, 22370.0], [23.2, 22370.0], [23.3, 22370.0], [23.4, 22370.0], [23.5, 22370.0], [23.6, 22370.0], [23.7, 22406.0], [23.8, 22406.0], [23.9, 22406.0], [24.0, 22406.0], [24.1, 22406.0], [24.2, 22406.0], [24.3, 22406.0], [24.4, 22406.0], [24.5, 22406.0], [24.6, 22406.0], [24.7, 22406.0], [24.8, 22406.0], [24.9, 22406.0], [25.0, 22406.0], [25.1, 22481.0], [25.2, 22481.0], [25.3, 22481.0], [25.4, 22481.0], [25.5, 22481.0], [25.6, 22481.0], [25.7, 22481.0], [25.8, 22481.0], [25.9, 22481.0], [26.0, 22481.0], [26.1, 22481.0], [26.2, 22481.0], [26.3, 22481.0], [26.4, 23283.0], [26.5, 23283.0], [26.6, 23283.0], [26.7, 23283.0], [26.8, 23283.0], [26.9, 23283.0], [27.0, 23283.0], [27.1, 23283.0], [27.2, 23283.0], [27.3, 23283.0], [27.4, 23283.0], [27.5, 23283.0], [27.6, 23283.0], [27.7, 23612.0], [27.8, 23612.0], [27.9, 23612.0], [28.0, 23612.0], [28.1, 23612.0], [28.2, 23612.0], [28.3, 23612.0], [28.4, 23612.0], [28.5, 23612.0], [28.6, 23612.0], [28.7, 23612.0], [28.8, 23612.0], [28.9, 23612.0], [29.0, 23741.0], [29.1, 23741.0], [29.2, 23741.0], [29.3, 23741.0], [29.4, 23741.0], [29.5, 23741.0], [29.6, 23741.0], [29.7, 23741.0], [29.8, 23741.0], [29.9, 23741.0], [30.0, 23741.0], [30.1, 23741.0], [30.2, 23741.0], [30.3, 24392.0], [30.4, 24392.0], [30.5, 24392.0], [30.6, 24392.0], [30.7, 24392.0], [30.8, 24392.0], [30.9, 24392.0], [31.0, 24392.0], [31.1, 24392.0], [31.2, 24392.0], [31.3, 24392.0], [31.4, 24392.0], [31.5, 24392.0], [31.6, 26905.0], [31.7, 26905.0], [31.8, 26905.0], [31.9, 26905.0], [32.0, 26905.0], [32.1, 26905.0], [32.2, 26905.0], [32.3, 26905.0], [32.4, 26905.0], [32.5, 26905.0], [32.6, 26905.0], [32.7, 26905.0], [32.8, 26905.0], [32.9, 27469.0], [33.0, 27469.0], [33.1, 27469.0], [33.2, 27469.0], [33.3, 27469.0], [33.4, 27469.0], [33.5, 27469.0], [33.6, 27469.0], [33.7, 27469.0], [33.8, 27469.0], [33.9, 27469.0], [34.0, 27469.0], [34.1, 27469.0], [34.2, 27469.0], [34.3, 27788.0], [34.4, 27788.0], [34.5, 27788.0], [34.6, 27788.0], [34.7, 27788.0], [34.8, 27788.0], [34.9, 27788.0], [35.0, 27788.0], [35.1, 27788.0], [35.2, 27788.0], [35.3, 27788.0], [35.4, 27788.0], [35.5, 27788.0], [35.6, 29175.0], [35.7, 29175.0], [35.8, 29175.0], [35.9, 29175.0], [36.0, 29175.0], [36.1, 29175.0], [36.2, 29175.0], [36.3, 29175.0], [36.4, 29175.0], [36.5, 29175.0], [36.6, 29175.0], [36.7, 29175.0], [36.8, 29175.0], [36.9, 29237.0], [37.0, 29237.0], [37.1, 29237.0], [37.2, 29237.0], [37.3, 29237.0], [37.4, 29237.0], [37.5, 29237.0], [37.6, 29237.0], [37.7, 29237.0], [37.8, 29237.0], [37.9, 29237.0], [38.0, 29237.0], [38.1, 29237.0], [38.2, 29833.0], [38.3, 29833.0], [38.4, 29833.0], [38.5, 29833.0], [38.6, 29833.0], [38.7, 29833.0], [38.8, 29833.0], [38.9, 29833.0], [39.0, 29833.0], [39.1, 29833.0], [39.2, 29833.0], [39.3, 29833.0], [39.4, 29833.0], [39.5, 29900.0], [39.6, 29900.0], [39.7, 29900.0], [39.8, 29900.0], [39.9, 29900.0], [40.0, 29900.0], [40.1, 29900.0], [40.2, 29900.0], [40.3, 29900.0], [40.4, 29900.0], [40.5, 29900.0], [40.6, 29900.0], [40.7, 29900.0], [40.8, 31324.0], [40.9, 31324.0], [41.0, 31324.0], [41.1, 31324.0], [41.2, 31324.0], [41.3, 31324.0], [41.4, 31324.0], [41.5, 31324.0], [41.6, 31324.0], [41.7, 31324.0], [41.8, 31324.0], [41.9, 31324.0], [42.0, 31324.0], [42.1, 31324.0], [42.2, 31597.0], [42.3, 31597.0], [42.4, 31597.0], [42.5, 31597.0], [42.6, 31597.0], [42.7, 31597.0], [42.8, 31597.0], [42.9, 31597.0], [43.0, 31597.0], [43.1, 31597.0], [43.2, 31597.0], [43.3, 31597.0], [43.4, 31597.0], [43.5, 31698.0], [43.6, 31698.0], [43.7, 31698.0], [43.8, 31698.0], [43.9, 31698.0], [44.0, 31698.0], [44.1, 31698.0], [44.2, 31698.0], [44.3, 31698.0], [44.4, 31698.0], [44.5, 31698.0], [44.6, 31698.0], [44.7, 31698.0], [44.8, 32088.0], [44.9, 32088.0], [45.0, 32088.0], [45.1, 32088.0], [45.2, 32088.0], [45.3, 32088.0], [45.4, 32088.0], [45.5, 32088.0], [45.6, 32088.0], [45.7, 32088.0], [45.8, 32088.0], [45.9, 32088.0], [46.0, 32088.0], [46.1, 33986.0], [46.2, 33986.0], [46.3, 33986.0], [46.4, 33986.0], [46.5, 33986.0], [46.6, 33986.0], [46.7, 33986.0], [46.8, 33986.0], [46.9, 33986.0], [47.0, 33986.0], [47.1, 33986.0], [47.2, 33986.0], [47.3, 33986.0], [47.4, 34530.0], [47.5, 34530.0], [47.6, 34530.0], [47.7, 34530.0], [47.8, 34530.0], [47.9, 34530.0], [48.0, 34530.0], [48.1, 34530.0], [48.2, 34530.0], [48.3, 34530.0], [48.4, 34530.0], [48.5, 34530.0], [48.6, 34530.0], [48.7, 36125.0], [48.8, 36125.0], [48.9, 36125.0], [49.0, 36125.0], [49.1, 36125.0], [49.2, 36125.0], [49.3, 36125.0], [49.4, 36125.0], [49.5, 36125.0], [49.6, 36125.0], [49.7, 36125.0], [49.8, 36125.0], [49.9, 36125.0], [50.0, 36125.0], [50.1, 36580.0], [50.2, 36580.0], [50.3, 36580.0], [50.4, 36580.0], [50.5, 36580.0], [50.6, 36580.0], [50.7, 36580.0], [50.8, 36580.0], [50.9, 36580.0], [51.0, 36580.0], [51.1, 36580.0], [51.2, 36580.0], [51.3, 36580.0], [51.4, 36675.0], [51.5, 36675.0], [51.6, 36675.0], [51.7, 36675.0], [51.8, 36675.0], [51.9, 36675.0], [52.0, 36675.0], [52.1, 36675.0], [52.2, 36675.0], [52.3, 36675.0], [52.4, 36675.0], [52.5, 36675.0], [52.6, 36675.0], [52.7, 36711.0], [52.8, 36711.0], [52.9, 36711.0], [53.0, 36711.0], [53.1, 36711.0], [53.2, 36711.0], [53.3, 36711.0], [53.4, 36711.0], [53.5, 36711.0], [53.6, 36711.0], [53.7, 36711.0], [53.8, 36711.0], [53.9, 36711.0], [54.0, 38093.0], [54.1, 38093.0], [54.2, 38093.0], [54.3, 38093.0], [54.4, 38093.0], [54.5, 38093.0], [54.6, 38093.0], [54.7, 38093.0], [54.8, 38093.0], [54.9, 38093.0], [55.0, 38093.0], [55.1, 38093.0], [55.2, 38093.0], [55.3, 38337.0], [55.4, 38337.0], [55.5, 38337.0], [55.6, 38337.0], [55.7, 38337.0], [55.8, 38337.0], [55.9, 38337.0], [56.0, 38337.0], [56.1, 38337.0], [56.2, 38337.0], [56.3, 38337.0], [56.4, 38337.0], [56.5, 38337.0], [56.6, 39637.0], [56.7, 39637.0], [56.8, 39637.0], [56.9, 39637.0], [57.0, 39637.0], [57.1, 39637.0], [57.2, 39637.0], [57.3, 39637.0], [57.4, 39637.0], [57.5, 39637.0], [57.6, 39637.0], [57.7, 39637.0], [57.8, 39637.0], [57.9, 40552.0], [58.0, 40552.0], [58.1, 40552.0], [58.2, 40552.0], [58.3, 40552.0], [58.4, 40552.0], [58.5, 40552.0], [58.6, 40552.0], [58.7, 40552.0], [58.8, 40552.0], [58.9, 40552.0], [59.0, 40552.0], [59.1, 40552.0], [59.2, 40552.0], [59.3, 40680.0], [59.4, 40680.0], [59.5, 40680.0], [59.6, 40680.0], [59.7, 40680.0], [59.8, 40680.0], [59.9, 40680.0], [60.0, 40680.0], [60.1, 40680.0], [60.2, 40680.0], [60.3, 40680.0], [60.4, 40680.0], [60.5, 40680.0], [60.6, 42484.0], [60.7, 42484.0], [60.8, 42484.0], [60.9, 42484.0], [61.0, 42484.0], [61.1, 42484.0], [61.2, 42484.0], [61.3, 42484.0], [61.4, 42484.0], [61.5, 42484.0], [61.6, 42484.0], [61.7, 42484.0], [61.8, 42484.0], [61.9, 45091.0], [62.0, 45091.0], [62.1, 45091.0], [62.2, 45091.0], [62.3, 45091.0], [62.4, 45091.0], [62.5, 45091.0], [62.6, 45091.0], [62.7, 45091.0], [62.8, 45091.0], [62.9, 45091.0], [63.0, 45091.0], [63.1, 45091.0], [63.2, 45430.0], [63.3, 45430.0], [63.4, 45430.0], [63.5, 45430.0], [63.6, 45430.0], [63.7, 45430.0], [63.8, 45430.0], [63.9, 45430.0], [64.0, 45430.0], [64.1, 45430.0], [64.2, 45430.0], [64.3, 45430.0], [64.4, 45430.0], [64.5, 50727.0], [64.6, 50727.0], [64.7, 50727.0], [64.8, 50727.0], [64.9, 50727.0], [65.0, 50727.0], [65.1, 50727.0], [65.2, 50727.0], [65.3, 50727.0], [65.4, 50727.0], [65.5, 50727.0], [65.6, 50727.0], [65.7, 50727.0], [65.8, 58206.0], [65.9, 58206.0], [66.0, 58206.0], [66.1, 58206.0], [66.2, 58206.0], [66.3, 58206.0], [66.4, 58206.0], [66.5, 58206.0], [66.6, 58206.0], [66.7, 58206.0], [66.8, 58206.0], [66.9, 58206.0], [67.0, 58206.0], [67.1, 58206.0], [67.2, 59444.0], [67.3, 59444.0], [67.4, 59444.0], [67.5, 59444.0], [67.6, 59444.0], [67.7, 59444.0], [67.8, 59444.0], [67.9, 59444.0], [68.0, 59444.0], [68.1, 59444.0], [68.2, 59444.0], [68.3, 59444.0], [68.4, 59444.0], [68.5, 60498.0], [68.6, 60498.0], [68.7, 60498.0], [68.8, 60498.0], [68.9, 60498.0], [69.0, 60498.0], [69.1, 60498.0], [69.2, 60498.0], [69.3, 60498.0], [69.4, 60498.0], [69.5, 60498.0], [69.6, 60498.0], [69.7, 60498.0], [69.8, 60569.0], [69.9, 60569.0], [70.0, 60569.0], [70.1, 60569.0], [70.2, 60569.0], [70.3, 60569.0], [70.4, 60569.0], [70.5, 60569.0], [70.6, 60569.0], [70.7, 60569.0], [70.8, 60569.0], [70.9, 60569.0], [71.0, 60569.0], [71.1, 64940.0], [71.2, 64940.0], [71.3, 64940.0], [71.4, 64940.0], [71.5, 64940.0], [71.6, 64940.0], [71.7, 64940.0], [71.8, 64940.0], [71.9, 64940.0], [72.0, 64940.0], [72.1, 64940.0], [72.2, 64940.0], [72.3, 64940.0], [72.4, 72600.0], [72.5, 72600.0], [72.6, 72600.0], [72.7, 72600.0], [72.8, 72600.0], [72.9, 72600.0], [73.0, 72600.0], [73.1, 72600.0], [73.2, 72600.0], [73.3, 72600.0], [73.4, 72600.0], [73.5, 72600.0], [73.6, 72600.0], [73.7, 73363.0], [73.8, 73363.0], [73.9, 73363.0], [74.0, 73363.0], [74.1, 73363.0], [74.2, 73363.0], [74.3, 73363.0], [74.4, 73363.0], [74.5, 73363.0], [74.6, 73363.0], [74.7, 73363.0], [74.8, 73363.0], [74.9, 73363.0], [75.0, 73363.0], [75.1, 80164.0], [75.2, 80164.0], [75.3, 80164.0], [75.4, 80164.0], [75.5, 80164.0], [75.6, 80164.0], [75.7, 80164.0], [75.8, 80164.0], [75.9, 80164.0], [76.0, 80164.0], [76.1, 80164.0], [76.2, 80164.0], [76.3, 80164.0], [76.4, 88395.0], [76.5, 88395.0], [76.6, 88395.0], [76.7, 88395.0], [76.8, 88395.0], [76.9, 88395.0], [77.0, 88395.0], [77.1, 88395.0], [77.2, 88395.0], [77.3, 88395.0], [77.4, 88395.0], [77.5, 88395.0], [77.6, 88395.0], [77.7, 90122.0], [77.8, 90122.0], [77.9, 90122.0], [78.0, 90122.0], [78.1, 90122.0], [78.2, 90122.0], [78.3, 90122.0], [78.4, 90122.0], [78.5, 90122.0], [78.6, 90122.0], [78.7, 90122.0], [78.8, 90122.0], [78.9, 90122.0], [79.0, 91047.0], [79.1, 91047.0], [79.2, 91047.0], [79.3, 91047.0], [79.4, 91047.0], [79.5, 91047.0], [79.6, 91047.0], [79.7, 91047.0], [79.8, 91047.0], [79.9, 91047.0], [80.0, 91047.0], [80.1, 91047.0], [80.2, 91047.0], [80.3, 93243.0], [80.4, 93243.0], [80.5, 93243.0], [80.6, 93243.0], [80.7, 93243.0], [80.8, 93243.0], [80.9, 93243.0], [81.0, 93243.0], [81.1, 93243.0], [81.2, 93243.0], [81.3, 93243.0], [81.4, 93243.0], [81.5, 93243.0], [81.6, 97373.0], [81.7, 97373.0], [81.8, 97373.0], [81.9, 97373.0], [82.0, 97373.0], [82.1, 97373.0], [82.2, 97373.0], [82.3, 97373.0], [82.4, 97373.0], [82.5, 97373.0], [82.6, 97373.0], [82.7, 97373.0], [82.8, 97373.0], [82.9, 104679.0], [83.0, 104679.0], [83.1, 104679.0], [83.2, 104679.0], [83.3, 104679.0], [83.4, 104679.0], [83.5, 104679.0], [83.6, 104679.0], [83.7, 104679.0], [83.8, 104679.0], [83.9, 104679.0], [84.0, 104679.0], [84.1, 104679.0], [84.2, 104679.0], [84.3, 106588.0], [84.4, 106588.0], [84.5, 106588.0], [84.6, 106588.0], [84.7, 106588.0], [84.8, 106588.0], [84.9, 106588.0], [85.0, 106588.0], [85.1, 106588.0], [85.2, 106588.0], [85.3, 106588.0], [85.4, 106588.0], [85.5, 106588.0], [85.6, 109959.0], [85.7, 109959.0], [85.8, 109959.0], [85.9, 109959.0], [86.0, 109959.0], [86.1, 109959.0], [86.2, 109959.0], [86.3, 109959.0], [86.4, 109959.0], [86.5, 109959.0], [86.6, 109959.0], [86.7, 109959.0], [86.8, 109959.0], [86.9, 120012.0], [87.0, 120012.0], [87.1, 120012.0], [87.2, 120012.0], [87.3, 120012.0], [87.4, 120012.0], [87.5, 120012.0], [87.6, 120012.0], [87.7, 120012.0], [87.8, 120012.0], [87.9, 120012.0], [88.0, 120012.0], [88.1, 120012.0], [88.2, 126493.0], [88.3, 126493.0], [88.4, 126493.0], [88.5, 126493.0], [88.6, 126493.0], [88.7, 126493.0], [88.8, 126493.0], [88.9, 126493.0], [89.0, 126493.0], [89.1, 126493.0], [89.2, 126493.0], [89.3, 126493.0], [89.4, 126493.0], [89.5, 127232.0], [89.6, 127232.0], [89.7, 127232.0], [89.8, 127232.0], [89.9, 127232.0], [90.0, 127232.0], [90.1, 127232.0], [90.2, 127232.0], [90.3, 127232.0], [90.4, 127232.0], [90.5, 127232.0], [90.6, 127232.0], [90.7, 127232.0], [90.8, 173290.0], [90.9, 173290.0], [91.0, 173290.0], [91.1, 173290.0], [91.2, 173290.0], [91.3, 173290.0], [91.4, 173290.0], [91.5, 173290.0], [91.6, 173290.0], [91.7, 173290.0], [91.8, 173290.0], [91.9, 173290.0], [92.0, 173290.0], [92.1, 173290.0], [92.2, 210685.0], [92.3, 210685.0], [92.4, 210685.0], [92.5, 210685.0], [92.6, 210685.0], [92.7, 210685.0], [92.8, 210685.0], [92.9, 210685.0], [93.0, 210685.0], [93.1, 210685.0], [93.2, 210685.0], [93.3, 210685.0], [93.4, 210685.0], [93.5, 228330.0], [93.6, 228330.0], [93.7, 228330.0], [93.8, 228330.0], [93.9, 228330.0], [94.0, 228330.0], [94.1, 228330.0], [94.2, 228330.0], [94.3, 228330.0], [94.4, 228330.0], [94.5, 228330.0], [94.6, 228330.0], [94.7, 228330.0], [94.8, 229727.0], [94.9, 229727.0], [95.0, 229727.0], [95.1, 229727.0], [95.2, 229727.0], [95.3, 229727.0], [95.4, 229727.0], [95.5, 229727.0], [95.6, 229727.0], [95.7, 229727.0], [95.8, 229727.0], [95.9, 229727.0], [96.0, 229727.0], [96.1, 251825.0], [96.2, 251825.0], [96.3, 251825.0], [96.4, 251825.0], [96.5, 251825.0], [96.6, 251825.0], [96.7, 251825.0], [96.8, 251825.0], [96.9, 251825.0], [97.0, 251825.0], [97.1, 251825.0], [97.2, 251825.0], [97.3, 251825.0], [97.4, 283225.0], [97.5, 283225.0], [97.6, 283225.0], [97.7, 283225.0], [97.8, 283225.0], [97.9, 283225.0], [98.0, 283225.0], [98.1, 283225.0], [98.2, 283225.0], [98.3, 283225.0], [98.4, 283225.0], [98.5, 283225.0], [98.6, 283225.0], [98.7, 505140.0], [98.8, 505140.0], [98.9, 505140.0], [99.0, 505140.0], [99.1, 505140.0], [99.2, 505140.0], [99.3, 505140.0], [99.4, 505140.0], [99.5, 505140.0], [99.6, 505140.0], [99.7, 505140.0], [99.8, 505140.0], [99.9, 505140.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 8500.0, "maxY": 2.0, "series": [{"data": [[173200.0, 1.0], [283200.0, 1.0], [229700.0, 1.0], [505100.0, 1.0], [73300.0, 1.0], [80100.0, 1.0], [88300.0, 1.0], [90100.0, 1.0], [97300.0, 1.0], [109900.0, 1.0], [106500.0, 1.0], [8500.0, 1.0], [9100.0, 1.0], [9900.0, 1.0], [12000.0, 1.0], [12300.0, 1.0], [12900.0, 1.0], [210600.0, 1.0], [13500.0, 1.0], [13900.0, 1.0], [14800.0, 1.0], [15200.0, 1.0], [251800.0, 1.0], [15900.0, 2.0], [16800.0, 1.0], [18200.0, 1.0], [19200.0, 1.0], [18900.0, 1.0], [20200.0, 1.0], [22400.0, 2.0], [22300.0, 1.0], [23200.0, 1.0], [23700.0, 1.0], [24300.0, 1.0], [23600.0, 1.0], [27400.0, 1.0], [26900.0, 1.0], [27700.0, 1.0], [29200.0, 1.0], [29100.0, 1.0], [29800.0, 1.0], [29900.0, 1.0], [31500.0, 1.0], [31300.0, 1.0], [31600.0, 1.0], [32000.0, 1.0], [34500.0, 1.0], [33900.0, 1.0], [36500.0, 1.0], [36600.0, 1.0], [36100.0, 1.0], [36700.0, 1.0], [38000.0, 1.0], [38300.0, 1.0], [39600.0, 1.0], [40500.0, 1.0], [40600.0, 1.0], [42400.0, 1.0], [45000.0, 1.0], [45400.0, 1.0], [50700.0, 1.0], [228300.0, 1.0], [58200.0, 1.0], [60400.0, 1.0], [60500.0, 1.0], [59400.0, 1.0], [64900.0, 1.0], [72600.0, 1.0], [93200.0, 1.0], [91000.0, 1.0], [104600.0, 1.0], [120000.0, 1.0], [126400.0, 1.0], [127200.0, 1.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 505100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 76.0, "minX": 2.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 76.0, "series": [{"data": [], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 76.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.79709804E12, "maxY": 5.0, "series": [{"data": [[1.79709804E12, 5.0], [1.797099E12, 2.5], [1.7970987E12, 5.0], [1.79709864E12, 5.0], [1.79709834E12, 5.0], [1.79709828E12, 5.0], [1.79709894E12, 4.5], [1.79709888E12, 5.0], [1.79709858E12, 5.0], [1.79709852E12, 5.0], [1.79709822E12, 5.0], [1.79709816E12, 5.0], [1.79709912E12, 1.0], [1.79709882E12, 5.0], [1.79709876E12, 5.0], [1.79709846E12, 5.0], [1.7970984E12, 5.0], [1.7970981E12, 5.0]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79709912E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 29175.0, "minX": 1.0, "maxY": 251825.0, "series": [{"data": [[4.0, 29175.0], [2.0, 127232.0], [1.0, 251825.0], [5.0, 61123.19444444446], [3.0, 91047.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}, {"data": [[4.868421052631579, 64475.64473684212]], "isOverall": false, "label": "JSONPlaceholder-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 5.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2.316666666666667, "minX": 1.79709804E12, "maxY": 173505.1, "series": [{"data": [[1.79709804E12, 104102.51666666666], [1.797099E12, 34701.066666666666], [1.7970987E12, 52051.73333333333], [1.79709864E12, 69401.91666666667], [1.79709834E12, 121453.11666666667], [1.79709828E12, 52051.1], [1.79709894E12, 34701.01666666667], [1.79709888E12, 104103.18333333333], [1.79709858E12, 173505.1], [1.79709852E12, 52051.3], [1.79709822E12, 17350.583333333332], [1.79709816E12, 121453.51666666666], [1.79709912E12, 17350.55], [1.79709882E12, 156154.55], [1.79709876E12, 69402.0], [1.79709846E12, 69401.78333333334], [1.7970984E12, 34700.8], [1.7970981E12, 34700.9]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79709804E12, 13.9], [1.797099E12, 4.633333333333334], [1.7970987E12, 6.95], [1.79709864E12, 9.266666666666667], [1.79709834E12, 16.216666666666665], [1.79709828E12, 6.95], [1.79709894E12, 4.633333333333334], [1.79709888E12, 13.9], [1.79709858E12, 23.166666666666668], [1.79709852E12, 6.95], [1.79709822E12, 2.316666666666667], [1.79709816E12, 16.216666666666665], [1.79709912E12, 2.316666666666667], [1.79709882E12, 20.85], [1.79709876E12, 9.266666666666667], [1.79709846E12, 9.266666666666667], [1.7970984E12, 4.633333333333334], [1.7970981E12, 4.633333333333334]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79709912E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 22311.5, "minX": 1.79709804E12, "maxY": 251825.0, "series": [{"data": [[1.79709804E12, 22311.5], [1.797099E12, 109139.5], [1.7970987E12, 87540.33333333333], [1.79709864E12, 36445.25], [1.79709834E12, 81066.85714285714], [1.79709828E12, 133029.6666666667], [1.79709894E12, 44309.5], [1.79709888E12, 36053.5], [1.79709858E12, 54750.09999999999], [1.79709852E12, 25837.333333333332], [1.79709822E12, 31597.0], [1.79709816E12, 57968.71428571429], [1.79709912E12, 251825.0], [1.79709882E12, 107333.0], [1.79709876E12, 33717.75], [1.79709846E12, 73986.75], [1.7970984E12, 50067.5], [1.7970981E12, 28468.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79709912E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 812.6666666666666, "minX": 1.79709804E12, "maxY": 4107.0, "series": [{"data": [[1.79709804E12, 949.0], [1.797099E12, 2327.0], [1.7970987E12, 1959.0], [1.79709864E12, 1020.5], [1.79709834E12, 1715.857142857143], [1.79709828E12, 2370.0], [1.79709894E12, 1378.0], [1.79709888E12, 1151.1666666666667], [1.79709858E12, 1529.9], [1.79709852E12, 812.6666666666666], [1.79709822E12, 1212.0], [1.79709816E12, 1718.5714285714287], [1.79709912E12, 4107.0], [1.79709882E12, 1738.2222222222222], [1.79709876E12, 1352.0], [1.79709846E12, 2319.75], [1.7970984E12, 1148.0], [1.7970981E12, 1530.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79709912E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79709804E12, "maxY": 628.75, "series": [{"data": [[1.79709804E12, 360.5], [1.797099E12, 0.0], [1.7970987E12, 0.0], [1.79709864E12, 361.0], [1.79709834E12, 205.57142857142858], [1.79709828E12, 335.6666666666667], [1.79709894E12, 239.5], [1.79709888E12, 317.0], [1.79709858E12, 138.60000000000002], [1.79709852E12, 339.66666666666663], [1.79709822E12, 0.0], [1.79709816E12, 436.85714285714283], [1.79709912E12, 0.0], [1.79709882E12, 110.11111111111113], [1.79709876E12, 628.75], [1.79709846E12, 267.75], [1.7970984E12, 257.0], [1.7970981E12, 0.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79709912E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 8598.0, "minX": 1.79709804E12, "maxY": 505140.0, "series": [{"data": [[1.79709804E12, 36580.0], [1.797099E12, 127232.0], [1.7970987E12, 104679.0], [1.79709864E12, 58206.0], [1.79709834E12, 229727.0], [1.79709828E12, 283225.0], [1.79709894E12, 59444.0], [1.79709888E12, 64940.0], [1.79709858E12, 228330.0], [1.79709852E12, 36125.0], [1.79709822E12, 31597.0], [1.79709816E12, 109959.0], [1.79709912E12, 251825.0], [1.79709882E12, 505140.0], [1.79709876E12, 50727.0], [1.79709846E12, 173290.0], [1.7970984E12, 60498.0], [1.7970981E12, 34530.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79709804E12, 36580.0], [1.797099E12, 127232.0], [1.7970987E12, 104679.0], [1.79709864E12, 58206.0], [1.79709834E12, 229727.0], [1.79709828E12, 283225.0], [1.79709894E12, 59444.0], [1.79709888E12, 64940.0], [1.79709858E12, 217498.20000000004], [1.79709852E12, 36125.0], [1.79709822E12, 31597.0], [1.79709816E12, 109959.0], [1.79709912E12, 251825.0], [1.79709882E12, 505140.0], [1.79709876E12, 50727.0], [1.79709846E12, 173290.0], [1.7970984E12, 60498.0], [1.7970981E12, 34530.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79709804E12, 36580.0], [1.797099E12, 127232.0], [1.7970987E12, 104679.0], [1.79709864E12, 58206.0], [1.79709834E12, 229727.0], [1.79709828E12, 283225.0], [1.79709894E12, 59444.0], [1.79709888E12, 64940.0], [1.79709858E12, 228330.0], [1.79709852E12, 36125.0], [1.79709822E12, 31597.0], [1.79709816E12, 109959.0], [1.79709912E12, 251825.0], [1.79709882E12, 505140.0], [1.79709876E12, 50727.0], [1.79709846E12, 173290.0], [1.7970984E12, 60498.0], [1.7970981E12, 34530.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79709804E12, 36580.0], [1.797099E12, 127232.0], [1.7970987E12, 104679.0], [1.79709864E12, 58206.0], [1.79709834E12, 229727.0], [1.79709828E12, 283225.0], [1.79709894E12, 59444.0], [1.79709888E12, 64940.0], [1.79709858E12, 228330.0], [1.79709852E12, 36125.0], [1.79709822E12, 31597.0], [1.79709816E12, 109959.0], [1.79709912E12, 251825.0], [1.79709882E12, 505140.0], [1.79709876E12, 50727.0], [1.79709846E12, 173290.0], [1.7970984E12, 60498.0], [1.7970981E12, 34530.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79709804E12, 12064.0], [1.797099E12, 91047.0], [1.7970987E12, 60569.0], [1.79709864E12, 23283.0], [1.79709834E12, 15966.0], [1.79709828E12, 27469.0], [1.79709894E12, 29175.0], [1.79709888E12, 13582.0], [1.79709858E12, 8598.0], [1.79709852E12, 18906.0], [1.79709822E12, 31597.0], [1.79709816E12, 24392.0], [1.79709912E12, 251825.0], [1.79709882E12, 12922.0], [1.79709876E12, 22370.0], [1.79709846E12, 36675.0], [1.7970984E12, 39637.0], [1.7970981E12, 22406.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79709804E12, 21019.0], [1.797099E12, 109139.5], [1.7970987E12, 97373.0], [1.79709864E12, 32146.0], [1.79709834E12, 38093.0], [1.79709828E12, 88395.0], [1.79709894E12, 44309.5], [1.79709888E12, 37524.0], [1.79709858E12, 23481.5], [1.79709852E12, 22481.0], [1.79709822E12, 31597.0], [1.79709816E12, 45091.0], [1.79709912E12, 251825.0], [1.79709882E12, 26905.0], [1.79709876E12, 30887.0], [1.79709846E12, 42991.0], [1.7970984E12, 50067.5], [1.7970981E12, 28468.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79709912E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 35327.5, "minX": 1.0, "maxY": 116540.5, "series": [{"data": [[1.0, 35327.5], [2.0, 116540.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 2.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 1338.0, "minX": 1.0, "maxY": 2420.0, "series": [{"data": [[1.0, 1338.0], [2.0, 2420.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 2.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79709804E12, "maxY": 0.18333333333333332, "series": [{"data": [[1.79709804E12, 0.18333333333333332], [1.7970987E12, 0.05], [1.79709864E12, 0.06666666666666667], [1.79709834E12, 0.11666666666666667], [1.79709828E12, 0.05], [1.79709888E12, 0.1], [1.79709858E12, 0.16666666666666666], [1.79709852E12, 0.05], [1.79709822E12, 0.016666666666666666], [1.79709816E12, 0.11666666666666667], [1.79709882E12, 0.15], [1.79709876E12, 0.06666666666666667], [1.79709846E12, 0.06666666666666667], [1.7970984E12, 0.03333333333333333], [1.7970981E12, 0.03333333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79709888E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79709804E12, "maxY": 0.16666666666666666, "series": [{"data": [[1.79709804E12, 0.1], [1.797099E12, 0.03333333333333333], [1.7970987E12, 0.05], [1.79709864E12, 0.06666666666666667], [1.79709834E12, 0.11666666666666667], [1.79709828E12, 0.05], [1.79709894E12, 0.03333333333333333], [1.79709888E12, 0.1], [1.79709858E12, 0.16666666666666666], [1.79709852E12, 0.05], [1.79709822E12, 0.016666666666666666], [1.79709816E12, 0.11666666666666667], [1.79709912E12, 0.016666666666666666], [1.79709882E12, 0.15], [1.79709876E12, 0.06666666666666667], [1.79709846E12, 0.06666666666666667], [1.7970984E12, 0.03333333333333333], [1.7970981E12, 0.03333333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79709912E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79709804E12, "maxY": 0.16666666666666666, "series": [{"data": [[1.79709804E12, 0.1], [1.797099E12, 0.03333333333333333], [1.7970987E12, 0.05], [1.79709864E12, 0.06666666666666667], [1.79709834E12, 0.11666666666666667], [1.79709828E12, 0.05], [1.79709894E12, 0.03333333333333333], [1.79709888E12, 0.1], [1.79709858E12, 0.16666666666666666], [1.79709852E12, 0.05], [1.79709822E12, 0.016666666666666666], [1.79709816E12, 0.11666666666666667], [1.79709912E12, 0.016666666666666666], [1.79709882E12, 0.15], [1.79709876E12, 0.06666666666666667], [1.79709846E12, 0.06666666666666667], [1.7970984E12, 0.03333333333333333], [1.7970981E12, 0.03333333333333333]], "isOverall": false, "label": "JSONPlaceholder-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79709912E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.016666666666666666, "minX": 1.79709804E12, "maxY": 0.16666666666666666, "series": [{"data": [[1.79709804E12, 0.1], [1.797099E12, 0.03333333333333333], [1.7970987E12, 0.05], [1.79709864E12, 0.06666666666666667], [1.79709834E12, 0.11666666666666667], [1.79709828E12, 0.05], [1.79709894E12, 0.03333333333333333], [1.79709888E12, 0.1], [1.79709858E12, 0.16666666666666666], [1.79709852E12, 0.05], [1.79709822E12, 0.016666666666666666], [1.79709816E12, 0.11666666666666667], [1.79709912E12, 0.016666666666666666], [1.79709882E12, 0.15], [1.79709876E12, 0.06666666666666667], [1.79709846E12, 0.06666666666666667], [1.7970984E12, 0.03333333333333333], [1.7970981E12, 0.03333333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79709912E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 0);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

