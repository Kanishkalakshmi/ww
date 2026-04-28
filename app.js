var app = angular.module("shopApp", []);

app.controller("shopController", function($scope, $http){

    $scope.user = {};

    $scope.submitForm = function(){

        // Check form + password match
        if($scope.shopForm.$valid && $scope.user.password === $scope.user.confirm){

            // 🔥 Send data to server
            $http.post("http://localhost:3000/register", $scope.user)
            .then(function(response){
                $scope.message = response.data.message;
            }, function(error){
                $scope.message = "Server error!";
            });

        } else {
            $scope.message = "Please correct errors!";
        }

    };

});