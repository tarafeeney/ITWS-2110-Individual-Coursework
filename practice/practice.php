<?php
   $servername='localhost';
   $username='root';
   $password='lindseyandtara111!';
   $dataName='friends';

   $conn = new mysqli($servername, $username, $password, $dataName);
/*
   if ($conn->connect_error){
      die("connection failed: ", $conn->connect_error);
   }
   */
   
/*


   
 
   $sql = "CREATE TABLE `mysql`.`friends` (\n"

    . "  `id` int(1) NOT NULL,\n"

    . "  `firstName` varchar(10) NOT NULL,\n"

    . "  `lastName` varchar(10) NOT NULL\n"

    . ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;ALTER TABLE `mysql`.`friends` ADD PRIMARY KEY (`id`);SET SQL_MODE=\'NO_AUTO_VALUE_ON_ZERO\';INSERT INTO `mysql`.`friends`(`id`, `firstName`, `lastName`) SELECT `id`, `firstName`, `lastName` FROM `friends`.`friends`;";

    
    */
   $itemsData = "SELECT * FROM friends";
   $result = $conn->query($itemsData);

   /*
   echo "<h1>  .$result[0].  </h1>"

   while ($row = $result->fetch_assoc()) {
      echo "First Name: " . $row["firstName"] . "<br>";
  }
   */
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