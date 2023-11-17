<?php
 
   $severname='feenetrpi883977.eastus.cloudapp.azure.com';
   $username='root@localhost';
   $password='lindseyandtara111!';
   $dataName='friends';

   $conn = new mysqli($severname, $username, $password, $dataName);

   if ($conn->connect_error){
      die("connection failed: ", $conn->connect_error);
   }
   



   $itemsData = "SELECT * FROM friends";
   $result = $conn->query($itemsData);

   echo "<h1>  .$result.  </h1>"
?>
<html lang="en">

<head>
   <meta charset="UTF-8">
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <title>Document</title>
</head>

<body>

   <h1>Tara Feeney: Lab 3</h1> 

</body>
</html> 