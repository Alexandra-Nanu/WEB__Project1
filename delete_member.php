<?php
include_once "config/database.php";

if (isset($_GET['id'])) { // check if the id perimeter is set in the get request
    $database = new Database(); //create a new instance of the database class to establish a database connection
    $db = $database->getConnection(); // get the database connection object

    $query = "DELETE FROM members WHERE id = ?"; //sql query
    $stmt = $db->prepare($query); //prepare the sql query for execution
    $stmt->execute([$_GET['id']]); // execute the query binding the id perimeter  from the get request to the placeholder
}
header("Location: members.php");
exit();
?>