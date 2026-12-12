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
        data: {"result": {"minY": 199.0, "minX": 0.0, "maxY": 25251.0, "series": [{"data": [[0.0, 199.0], [0.1, 199.0], [0.2, 200.0], [0.3, 200.0], [0.4, 209.0], [0.5, 209.0], [0.6, 210.0], [0.7, 210.0], [0.8, 210.0], [0.9, 212.0], [1.0, 212.0], [1.1, 214.0], [1.2, 214.0], [1.3, 223.0], [1.4, 223.0], [1.5, 238.0], [1.6, 314.0], [1.7, 314.0], [1.8, 322.0], [1.9, 322.0], [2.0, 351.0], [2.1, 351.0], [2.2, 354.0], [2.3, 359.0], [2.4, 359.0], [2.5, 373.0], [2.6, 373.0], [2.7, 385.0], [2.8, 385.0], [2.9, 390.0], [3.0, 390.0], [3.1, 405.0], [3.2, 416.0], [3.3, 416.0], [3.4, 420.0], [3.5, 420.0], [3.6, 424.0], [3.7, 424.0], [3.8, 424.0], [3.9, 425.0], [4.0, 425.0], [4.1, 432.0], [4.2, 432.0], [4.3, 437.0], [4.4, 437.0], [4.5, 437.0], [4.6, 440.0], [4.7, 440.0], [4.8, 440.0], [4.9, 440.0], [5.0, 442.0], [5.1, 442.0], [5.2, 443.0], [5.3, 443.0], [5.4, 445.0], [5.5, 447.0], [5.6, 447.0], [5.7, 448.0], [5.8, 448.0], [5.9, 450.0], [6.0, 450.0], [6.1, 459.0], [6.2, 461.0], [6.3, 461.0], [6.4, 463.0], [6.5, 463.0], [6.6, 465.0], [6.7, 465.0], [6.8, 466.0], [6.9, 473.0], [7.0, 473.0], [7.1, 474.0], [7.2, 474.0], [7.3, 475.0], [7.4, 475.0], [7.5, 476.0], [7.6, 477.0], [7.7, 477.0], [7.8, 478.0], [7.9, 478.0], [8.0, 480.0], [8.1, 480.0], [8.2, 481.0], [8.3, 481.0], [8.4, 481.0], [8.5, 483.0], [8.6, 483.0], [8.7, 488.0], [8.8, 488.0], [8.9, 489.0], [9.0, 489.0], [9.1, 491.0], [9.2, 492.0], [9.3, 492.0], [9.4, 492.0], [9.5, 492.0], [9.6, 493.0], [9.7, 493.0], [9.8, 496.0], [9.9, 497.0], [10.0, 497.0], [10.1, 502.0], [10.2, 502.0], [10.3, 505.0], [10.4, 505.0], [10.5, 506.0], [10.6, 506.0], [10.7, 509.0], [10.8, 509.0], [10.9, 509.0], [11.0, 511.0], [11.1, 511.0], [11.2, 512.0], [11.3, 512.0], [11.4, 512.0], [11.5, 519.0], [11.6, 519.0], [11.7, 520.0], [11.8, 520.0], [11.9, 521.0], [12.0, 521.0], [12.1, 523.0], [12.2, 531.0], [12.3, 531.0], [12.4, 533.0], [12.5, 533.0], [12.6, 535.0], [12.7, 535.0], [12.8, 538.0], [12.9, 543.0], [13.0, 543.0], [13.1, 543.0], [13.2, 543.0], [13.3, 546.0], [13.4, 546.0], [13.5, 547.0], [13.6, 547.0], [13.7, 549.0], [13.8, 549.0], [13.9, 549.0], [14.0, 551.0], [14.1, 551.0], [14.2, 554.0], [14.3, 554.0], [14.4, 554.0], [14.5, 561.0], [14.6, 561.0], [14.7, 562.0], [14.8, 562.0], [14.9, 563.0], [15.0, 563.0], [15.1, 564.0], [15.2, 565.0], [15.3, 565.0], [15.4, 565.0], [15.5, 565.0], [15.6, 566.0], [15.7, 566.0], [15.8, 569.0], [15.9, 569.0], [16.0, 569.0], [16.1, 569.0], [16.2, 569.0], [16.3, 569.0], [16.4, 569.0], [16.5, 570.0], [16.6, 570.0], [16.7, 570.0], [16.8, 572.0], [16.9, 572.0], [17.0, 573.0], [17.1, 573.0], [17.2, 575.0], [17.3, 575.0], [17.4, 576.0], [17.5, 578.0], [17.6, 578.0], [17.7, 578.0], [17.8, 578.0], [17.9, 579.0], [18.0, 579.0], [18.1, 585.0], [18.2, 587.0], [18.3, 587.0], [18.4, 588.0], [18.5, 588.0], [18.6, 588.0], [18.7, 588.0], [18.8, 589.0], [18.9, 589.0], [19.0, 590.0], [19.1, 590.0], [19.2, 590.0], [19.3, 591.0], [19.4, 591.0], [19.5, 591.0], [19.6, 591.0], [19.7, 592.0], [19.8, 592.0], [19.9, 592.0], [20.0, 593.0], [20.1, 593.0], [20.2, 595.0], [20.3, 595.0], [20.4, 596.0], [20.5, 596.0], [20.6, 596.0], [20.7, 599.0], [20.8, 599.0], [20.9, 599.0], [21.0, 599.0], [21.1, 600.0], [21.2, 600.0], [21.3, 600.0], [21.4, 601.0], [21.5, 601.0], [21.6, 602.0], [21.7, 602.0], [21.8, 602.0], [21.9, 602.0], [22.0, 603.0], [22.1, 603.0], [22.2, 603.0], [22.3, 603.0], [22.4, 603.0], [22.5, 604.0], [22.6, 604.0], [22.7, 607.0], [22.8, 607.0], [22.9, 607.0], [23.0, 607.0], [23.1, 607.0], [23.2, 608.0], [23.3, 608.0], [23.4, 609.0], [23.5, 611.0], [23.6, 611.0], [23.7, 611.0], [23.8, 611.0], [23.9, 612.0], [24.0, 612.0], [24.1, 612.0], [24.2, 612.0], [24.3, 613.0], [24.4, 614.0], [24.5, 614.0], [24.6, 614.0], [24.7, 614.0], [24.8, 615.0], [24.9, 615.0], [25.0, 615.0], [25.1, 616.0], [25.2, 616.0], [25.3, 617.0], [25.4, 617.0], [25.5, 617.0], [25.6, 617.0], [25.7, 618.0], [25.8, 618.0], [25.9, 618.0], [26.0, 620.0], [26.1, 620.0], [26.2, 621.0], [26.3, 621.0], [26.4, 623.0], [26.5, 623.0], [26.6, 623.0], [26.7, 623.0], [26.8, 623.0], [26.9, 623.0], [27.0, 623.0], [27.1, 627.0], [27.2, 627.0], [27.3, 628.0], [27.4, 628.0], [27.5, 628.0], [27.6, 628.0], [27.7, 628.0], [27.8, 632.0], [27.9, 632.0], [28.0, 633.0], [28.1, 633.0], [28.2, 633.0], [28.3, 634.0], [28.4, 634.0], [28.5, 634.0], [28.6, 634.0], [28.7, 635.0], [28.8, 635.0], [28.9, 635.0], [29.0, 635.0], [29.1, 635.0], [29.2, 639.0], [29.3, 639.0], [29.4, 639.0], [29.5, 639.0], [29.6, 639.0], [29.7, 640.0], [29.8, 640.0], [29.9, 641.0], [30.0, 641.0], [30.1, 641.0], [30.2, 641.0], [30.3, 642.0], [30.4, 642.0], [30.5, 642.0], [30.6, 643.0], [30.7, 643.0], [30.8, 643.0], [30.9, 643.0], [31.0, 643.0], [31.1, 644.0], [31.2, 644.0], [31.3, 645.0], [31.4, 645.0], [31.5, 645.0], [31.6, 645.0], [31.7, 646.0], [31.8, 646.0], [31.9, 647.0], [32.0, 647.0], [32.1, 647.0], [32.2, 648.0], [32.3, 648.0], [32.4, 650.0], [32.5, 650.0], [32.6, 652.0], [32.7, 652.0], [32.8, 652.0], [32.9, 652.0], [33.0, 652.0], [33.1, 653.0], [33.2, 653.0], [33.3, 656.0], [33.4, 657.0], [33.5, 657.0], [33.6, 658.0], [33.7, 658.0], [33.8, 658.0], [33.9, 658.0], [34.0, 661.0], [34.1, 661.0], [34.2, 661.0], [34.3, 663.0], [34.4, 663.0], [34.5, 664.0], [34.6, 664.0], [34.7, 664.0], [34.8, 664.0], [34.9, 665.0], [35.0, 665.0], [35.1, 665.0], [35.2, 666.0], [35.3, 666.0], [35.4, 667.0], [35.5, 667.0], [35.6, 669.0], [35.7, 670.0], [35.8, 670.0], [35.9, 672.0], [36.0, 672.0], [36.1, 672.0], [36.2, 672.0], [36.3, 672.0], [36.4, 673.0], [36.5, 673.0], [36.6, 673.0], [36.7, 673.0], [36.8, 674.0], [36.9, 674.0], [37.0, 674.0], [37.1, 674.0], [37.2, 674.0], [37.3, 676.0], [37.4, 676.0], [37.5, 676.0], [37.6, 676.0], [37.7, 677.0], [37.8, 677.0], [37.9, 680.0], [38.0, 680.0], [38.1, 680.0], [38.2, 680.0], [38.3, 680.0], [38.4, 680.0], [38.5, 680.0], [38.6, 680.0], [38.7, 681.0], [38.8, 681.0], [38.9, 681.0], [39.0, 681.0], [39.1, 682.0], [39.2, 682.0], [39.3, 682.0], [39.4, 684.0], [39.5, 684.0], [39.6, 685.0], [39.7, 685.0], [39.8, 685.0], [39.9, 685.0], [40.0, 686.0], [40.1, 686.0], [40.2, 687.0], [40.3, 688.0], [40.4, 688.0], [40.5, 688.0], [40.6, 688.0], [40.7, 688.0], [40.8, 688.0], [40.9, 688.0], [41.0, 690.0], [41.1, 690.0], [41.2, 692.0], [41.3, 692.0], [41.4, 692.0], [41.5, 692.0], [41.6, 693.0], [41.7, 693.0], [41.8, 693.0], [41.9, 694.0], [42.0, 694.0], [42.1, 694.0], [42.2, 694.0], [42.3, 694.0], [42.4, 694.0], [42.5, 695.0], [42.6, 696.0], [42.7, 696.0], [42.8, 696.0], [42.9, 696.0], [43.0, 697.0], [43.1, 697.0], [43.2, 699.0], [43.3, 700.0], [43.4, 700.0], [43.5, 700.0], [43.6, 700.0], [43.7, 702.0], [43.8, 702.0], [43.9, 703.0], [44.0, 703.0], [44.1, 703.0], [44.2, 704.0], [44.3, 704.0], [44.4, 704.0], [44.5, 704.0], [44.6, 704.0], [44.7, 705.0], [44.8, 705.0], [44.9, 706.0], [45.0, 706.0], [45.1, 707.0], [45.2, 707.0], [45.3, 708.0], [45.4, 708.0], [45.5, 709.0], [45.6, 709.0], [45.7, 709.0], [45.8, 710.0], [45.9, 710.0], [46.0, 713.0], [46.1, 713.0], [46.2, 714.0], [46.3, 714.0], [46.4, 714.0], [46.5, 714.0], [46.6, 714.0], [46.7, 715.0], [46.8, 715.0], [46.9, 715.0], [47.0, 716.0], [47.1, 716.0], [47.2, 718.0], [47.3, 718.0], [47.4, 718.0], [47.5, 718.0], [47.6, 719.0], [47.7, 719.0], [47.8, 720.0], [47.9, 720.0], [48.0, 720.0], [48.1, 720.0], [48.2, 720.0], [48.3, 720.0], [48.4, 720.0], [48.5, 720.0], [48.6, 722.0], [48.7, 722.0], [48.8, 722.0], [48.9, 722.0], [49.0, 723.0], [49.1, 723.0], [49.2, 723.0], [49.3, 723.0], [49.4, 723.0], [49.5, 725.0], [49.6, 725.0], [49.7, 725.0], [49.8, 725.0], [49.9, 725.0], [50.0, 725.0], [50.1, 728.0], [50.2, 731.0], [50.3, 731.0], [50.4, 731.0], [50.5, 731.0], [50.6, 733.0], [50.7, 733.0], [50.8, 733.0], [50.9, 734.0], [51.0, 734.0], [51.1, 735.0], [51.2, 735.0], [51.3, 735.0], [51.4, 735.0], [51.5, 736.0], [51.6, 737.0], [51.7, 737.0], [51.8, 738.0], [51.9, 738.0], [52.0, 738.0], [52.1, 738.0], [52.2, 742.0], [52.3, 743.0], [52.4, 743.0], [52.5, 744.0], [52.6, 744.0], [52.7, 745.0], [52.8, 745.0], [52.9, 745.0], [53.0, 745.0], [53.1, 745.0], [53.2, 745.0], [53.3, 745.0], [53.4, 748.0], [53.5, 748.0], [53.6, 748.0], [53.7, 748.0], [53.8, 751.0], [53.9, 751.0], [54.0, 751.0], [54.1, 751.0], [54.2, 751.0], [54.3, 752.0], [54.4, 752.0], [54.5, 752.0], [54.6, 754.0], [54.7, 754.0], [54.8, 756.0], [54.9, 756.0], [55.0, 757.0], [55.1, 757.0], [55.2, 758.0], [55.3, 758.0], [55.4, 759.0], [55.5, 761.0], [55.6, 761.0], [55.7, 762.0], [55.8, 762.0], [55.9, 763.0], [56.0, 763.0], [56.1, 764.0], [56.2, 764.0], [56.3, 764.0], [56.4, 768.0], [56.5, 768.0], [56.6, 770.0], [56.7, 770.0], [56.8, 770.0], [56.9, 770.0], [57.0, 770.0], [57.1, 772.0], [57.2, 772.0], [57.3, 774.0], [57.4, 774.0], [57.5, 775.0], [57.6, 776.0], [57.7, 776.0], [57.8, 777.0], [57.9, 777.0], [58.0, 777.0], [58.1, 777.0], [58.2, 779.0], [58.3, 779.0], [58.4, 780.0], [58.5, 780.0], [58.6, 780.0], [58.7, 784.0], [58.8, 784.0], [58.9, 785.0], [59.0, 785.0], [59.1, 790.0], [59.2, 794.0], [59.3, 794.0], [59.4, 795.0], [59.5, 795.0], [59.6, 797.0], [59.7, 797.0], [59.8, 798.0], [59.9, 799.0], [60.0, 799.0], [60.1, 799.0], [60.2, 799.0], [60.3, 800.0], [60.4, 800.0], [60.5, 801.0], [60.6, 801.0], [60.7, 805.0], [60.8, 806.0], [60.9, 806.0], [61.0, 808.0], [61.1, 808.0], [61.2, 809.0], [61.3, 809.0], [61.4, 810.0], [61.5, 811.0], [61.6, 811.0], [61.7, 813.0], [61.8, 813.0], [61.9, 813.0], [62.0, 813.0], [62.1, 815.0], [62.2, 816.0], [62.3, 816.0], [62.4, 816.0], [62.5, 816.0], [62.6, 817.0], [62.7, 817.0], [62.8, 817.0], [62.9, 823.0], [63.0, 823.0], [63.1, 824.0], [63.2, 824.0], [63.3, 825.0], [63.4, 825.0], [63.5, 825.0], [63.6, 825.0], [63.7, 825.0], [63.8, 826.0], [63.9, 826.0], [64.0, 826.0], [64.1, 826.0], [64.2, 829.0], [64.3, 829.0], [64.4, 829.0], [64.5, 830.0], [64.6, 830.0], [64.7, 831.0], [64.8, 831.0], [64.9, 832.0], [65.0, 832.0], [65.1, 832.0], [65.2, 837.0], [65.3, 837.0], [65.4, 837.0], [65.5, 837.0], [65.6, 839.0], [65.7, 839.0], [65.8, 842.0], [65.9, 842.0], [66.0, 846.0], [66.1, 848.0], [66.2, 848.0], [66.3, 852.0], [66.4, 852.0], [66.5, 852.0], [66.6, 852.0], [66.7, 855.0], [66.8, 856.0], [66.9, 856.0], [67.0, 859.0], [67.1, 859.0], [67.2, 863.0], [67.3, 863.0], [67.4, 865.0], [67.5, 866.0], [67.6, 866.0], [67.7, 868.0], [67.8, 868.0], [67.9, 869.0], [68.0, 869.0], [68.1, 871.0], [68.2, 873.0], [68.3, 873.0], [68.4, 874.0], [68.5, 874.0], [68.6, 877.0], [68.7, 877.0], [68.8, 877.0], [68.9, 877.0], [69.0, 879.0], [69.1, 879.0], [69.2, 879.0], [69.3, 883.0], [69.4, 883.0], [69.5, 884.0], [69.6, 884.0], [69.7, 884.0], [69.8, 890.0], [69.9, 890.0], [70.0, 890.0], [70.1, 890.0], [70.2, 890.0], [70.3, 890.0], [70.4, 892.0], [70.5, 895.0], [70.6, 895.0], [70.7, 895.0], [70.8, 895.0], [70.9, 896.0], [71.0, 896.0], [71.1, 896.0], [71.2, 896.0], [71.3, 897.0], [71.4, 897.0], [71.5, 897.0], [71.6, 902.0], [71.7, 902.0], [71.8, 903.0], [71.9, 903.0], [72.0, 904.0], [72.1, 904.0], [72.2, 904.0], [72.3, 904.0], [72.4, 904.0], [72.5, 904.0], [72.6, 904.0], [72.7, 907.0], [72.8, 908.0], [72.9, 908.0], [73.0, 912.0], [73.1, 912.0], [73.2, 916.0], [73.3, 916.0], [73.4, 926.0], [73.5, 926.0], [73.6, 926.0], [73.7, 926.0], [73.8, 926.0], [73.9, 931.0], [74.0, 931.0], [74.1, 931.0], [74.2, 931.0], [74.3, 932.0], [74.4, 933.0], [74.5, 933.0], [74.6, 934.0], [74.7, 934.0], [74.8, 936.0], [74.9, 936.0], [75.0, 937.0], [75.1, 939.0], [75.2, 939.0], [75.3, 940.0], [75.4, 940.0], [75.5, 940.0], [75.6, 940.0], [75.7, 941.0], [75.8, 944.0], [75.9, 944.0], [76.0, 945.0], [76.1, 945.0], [76.2, 946.0], [76.3, 946.0], [76.4, 949.0], [76.5, 949.0], [76.6, 949.0], [76.7, 949.0], [76.8, 949.0], [76.9, 954.0], [77.0, 954.0], [77.1, 956.0], [77.2, 956.0], [77.3, 958.0], [77.4, 961.0], [77.5, 961.0], [77.6, 966.0], [77.7, 966.0], [77.8, 968.0], [77.9, 968.0], [78.0, 970.0], [78.1, 971.0], [78.2, 971.0], [78.3, 971.0], [78.4, 971.0], [78.5, 974.0], [78.6, 974.0], [78.7, 979.0], [78.8, 983.0], [78.9, 983.0], [79.0, 984.0], [79.1, 984.0], [79.2, 985.0], [79.3, 985.0], [79.4, 985.0], [79.5, 985.0], [79.6, 988.0], [79.7, 988.0], [79.8, 988.0], [79.9, 991.0], [80.0, 991.0], [80.1, 992.0], [80.2, 992.0], [80.3, 993.0], [80.4, 995.0], [80.5, 995.0], [80.6, 995.0], [80.7, 995.0], [80.8, 1004.0], [80.9, 1004.0], [81.0, 1006.0], [81.1, 1014.0], [81.2, 1014.0], [81.3, 1019.0], [81.4, 1019.0], [81.5, 1020.0], [81.6, 1020.0], [81.7, 1021.0], [81.8, 1021.0], [81.9, 1033.0], [82.0, 1034.0], [82.1, 1034.0], [82.2, 1035.0], [82.3, 1035.0], [82.4, 1043.0], [82.5, 1043.0], [82.6, 1046.0], [82.7, 1046.0], [82.8, 1046.0], [82.9, 1047.0], [83.0, 1047.0], [83.1, 1055.0], [83.2, 1055.0], [83.3, 1055.0], [83.4, 1062.0], [83.5, 1062.0], [83.6, 1064.0], [83.7, 1064.0], [83.8, 1071.0], [83.9, 1071.0], [84.0, 1071.0], [84.1, 1073.0], [84.2, 1073.0], [84.3, 1075.0], [84.4, 1075.0], [84.5, 1078.0], [84.6, 1078.0], [84.7, 1093.0], [84.8, 1093.0], [84.9, 1096.0], [85.0, 1098.0], [85.1, 1098.0], [85.2, 1101.0], [85.3, 1101.0], [85.4, 1104.0], [85.5, 1104.0], [85.6, 1116.0], [85.7, 1116.0], [85.8, 1116.0], [85.9, 1131.0], [86.0, 1131.0], [86.1, 1137.0], [86.2, 1137.0], [86.3, 1144.0], [86.4, 1160.0], [86.5, 1160.0], [86.6, 1161.0], [86.7, 1161.0], [86.8, 1190.0], [86.9, 1190.0], [87.0, 1211.0], [87.1, 1211.0], [87.2, 1216.0], [87.3, 1221.0], [87.4, 1221.0], [87.5, 1224.0], [87.6, 1224.0], [87.7, 1232.0], [87.8, 1232.0], [87.9, 1261.0], [88.0, 1275.0], [88.1, 1275.0], [88.2, 1286.0], [88.3, 1286.0], [88.4, 1321.0], [88.5, 1321.0], [88.6, 1348.0], [88.7, 1356.0], [88.8, 1356.0], [88.9, 1359.0], [89.0, 1359.0], [89.1, 1361.0], [89.2, 1361.0], [89.3, 1364.0], [89.4, 1368.0], [89.5, 1368.0], [89.6, 1408.0], [89.7, 1408.0], [89.8, 1413.0], [89.9, 1413.0], [90.0, 1414.0], [90.1, 1414.0], [90.2, 1418.0], [90.3, 1420.0], [90.4, 1420.0], [90.5, 1421.0], [90.6, 1421.0], [90.7, 1433.0], [90.8, 1433.0], [90.9, 1435.0], [91.0, 1438.0], [91.1, 1438.0], [91.2, 1439.0], [91.3, 1439.0], [91.4, 1442.0], [91.5, 1442.0], [91.6, 1461.0], [91.7, 1491.0], [91.8, 1491.0], [91.9, 1499.0], [92.0, 1499.0], [92.1, 1508.0], [92.2, 1508.0], [92.3, 1548.0], [92.4, 1548.0], [92.5, 1569.0], [92.6, 1587.0], [92.7, 1587.0], [92.8, 1600.0], [92.9, 1600.0], [93.0, 1618.0], [93.1, 1618.0], [93.2, 1659.0], [93.3, 1696.0], [93.4, 1696.0], [93.5, 1702.0], [93.6, 1702.0], [93.7, 1709.0], [93.8, 1709.0], [93.9, 1725.0], [94.0, 1736.0], [94.1, 1736.0], [94.2, 1754.0], [94.3, 1754.0], [94.4, 1772.0], [94.5, 1772.0], [94.6, 1803.0], [94.7, 1812.0], [94.8, 1812.0], [94.9, 1819.0], [95.0, 1819.0], [95.1, 1838.0], [95.2, 1838.0], [95.3, 1839.0], [95.4, 1839.0], [95.5, 1854.0], [95.6, 1880.0], [95.7, 1880.0], [95.8, 1883.0], [95.9, 1883.0], [96.0, 1910.0], [96.1, 1910.0], [96.2, 1957.0], [96.3, 1987.0], [96.4, 1987.0], [96.5, 2052.0], [96.6, 2052.0], [96.7, 2095.0], [96.8, 2095.0], [96.9, 2106.0], [97.0, 2129.0], [97.1, 2129.0], [97.2, 2152.0], [97.3, 2152.0], [97.4, 2225.0], [97.5, 2225.0], [97.6, 2272.0], [97.7, 2272.0], [97.8, 2511.0], [97.9, 2547.0], [98.0, 2547.0], [98.1, 2556.0], [98.2, 2556.0], [98.3, 2679.0], [98.4, 2679.0], [98.5, 4334.0], [98.6, 4750.0], [98.7, 4750.0], [98.8, 9976.0], [98.9, 9976.0], [99.0, 12824.0], [99.1, 12824.0], [99.2, 14122.0], [99.3, 15712.0], [99.4, 15712.0], [99.5, 19759.0], [99.6, 19759.0], [99.7, 23706.0], [99.8, 23706.0], [99.9, 25251.0], [100.0, 25251.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 100.0, "maxY": 126.0, "series": [{"data": [[600.0, 126.0], [9900.0, 1.0], [700.0, 96.0], [800.0, 64.0], [12800.0, 1.0], [14100.0, 1.0], [900.0, 52.0], [15700.0, 1.0], [1000.0, 25.0], [1100.0, 10.0], [1200.0, 8.0], [19700.0, 1.0], [1300.0, 7.0], [1400.0, 14.0], [1500.0, 4.0], [23700.0, 1.0], [25200.0, 1.0], [100.0, 1.0], [1600.0, 4.0], [1700.0, 6.0], [1800.0, 8.0], [1900.0, 3.0], [2000.0, 2.0], [2100.0, 3.0], [2200.0, 2.0], [2500.0, 3.0], [2600.0, 1.0], [200.0, 8.0], [4300.0, 1.0], [300.0, 8.0], [4700.0, 1.0], [400.0, 40.0], [500.0, 62.0]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 25200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 45.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 464.0, "series": [{"data": [[0.0, 57.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 464.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 45.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 4.388429752066115, "minX": 1.79666724E12, "maxY": 5.0, "series": [{"data": [[1.79666736E12, 4.937888198757763], [1.79666724E12, 4.388429752066115], [1.7966673E12, 5.0]], "isOverall": false, "label": "Thread Group", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79666736E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 616.9090909090909, "minX": 1.0, "maxY": 6749.5, "series": [{"data": [[1.0, 6749.5], [2.0, 2284.8333333333335], [4.0, 663.0], [5.0, 989.3969754253308], [3.0, 616.9090909090909]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}, {"data": [[4.851590106007062, 1044.5636042402823]], "isOverall": false, "label": "JSONPlaceholder-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 5.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 280.31666666666666, "minX": 1.79666724E12, "maxY": 4927525.25, "series": [{"data": [[1.79666736E12, 2793422.0], [1.79666724E12, 2099403.1], [1.7966673E12, 4927525.25]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79666736E12, 372.98333333333335], [1.79666724E12, 280.31666666666666], [1.7966673E12, 657.9333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79666736E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 924.0991735537191, "minX": 1.79666724E12, "maxY": 1152.9440993788821, "series": [{"data": [[1.79666736E12, 1152.9440993788821], [1.79666724E12, 924.0991735537191], [1.7966673E12, 1034.4471830985917]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79666736E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 183.80745341614897, "minX": 1.79666724E12, "maxY": 197.08802816901402, "series": [{"data": [[1.79666736E12, 183.80745341614897], [1.79666724E12, 193.57851239669426], [1.7966673E12, 197.08802816901402]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79666736E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79666724E12, "maxY": 17.20661157024793, "series": [{"data": [[1.79666736E12, 0.0], [1.79666724E12, 17.20661157024793], [1.7966673E12, 5.718309859154928]], "isOverall": false, "label": "JSONPlaceholder", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79666736E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 199.0, "minX": 1.79666724E12, "maxY": 25251.0, "series": [{"data": [[1.79666736E12, 25251.0], [1.79666724E12, 4750.0], [1.7966673E12, 14122.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79666736E12, 822.0000000000002], [1.79666724E12, 1720.3999999999999], [1.7966673E12, 1434.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79666736E12, 24293.09999999999], [1.79666724E12, 4294.380000000003], [1.7966673E12, 10403.199999999935]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79666736E12, 969.3000000000001], [1.79666724E12, 2215.399999999999], [1.7966673E12, 1850.25]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79666736E12, 359.0], [1.79666724E12, 199.0], [1.7966673E12, 351.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79666736E12, 639.0], [1.79666724E12, 759.0], [1.7966673E12, 831.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79666736E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 683.0, "minX": 1.0, "maxY": 24478.5, "series": [{"data": [[4.0, 759.0], [8.0, 849.0], [1.0, 24478.5], [5.0, 734.0], [3.0, 695.0], [6.0, 683.0], [7.0, 733.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 147.0, "minX": 1.0, "maxY": 858.5, "series": [{"data": [[4.0, 148.0], [8.0, 147.0], [1.0, 858.5], [5.0, 149.0], [3.0, 149.0], [6.0, 147.0], [7.0, 150.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 8.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 2.1, "minX": 1.79666724E12, "maxY": 4.733333333333333, "series": [{"data": [[1.79666736E12, 2.6], [1.79666724E12, 2.1], [1.7966673E12, 4.733333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79666736E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 2.0166666666666666, "minX": 1.79666724E12, "maxY": 4.733333333333333, "series": [{"data": [[1.79666736E12, 2.683333333333333], [1.79666724E12, 2.0166666666666666], [1.7966673E12, 4.733333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79666736E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 2.0166666666666666, "minX": 1.79666724E12, "maxY": 4.733333333333333, "series": [{"data": [[1.79666736E12, 2.683333333333333], [1.79666724E12, 2.0166666666666666], [1.7966673E12, 4.733333333333333]], "isOverall": false, "label": "JSONPlaceholder-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79666736E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 2.0166666666666666, "minX": 1.79666724E12, "maxY": 4.733333333333333, "series": [{"data": [[1.79666736E12, 2.683333333333333], [1.79666724E12, 2.0166666666666666], [1.7966673E12, 4.733333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79666736E12, "title": "Total Transactions Per Second"}},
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

