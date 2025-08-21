<?php
class Database{
    //conection to data base
    private $host = "localhost";
    private $db_name ="techpower";
    private $username = "root";
    private $passwoerd ="";
    public $conn; // variabila care este decalrata dar nu atribuita
    // va stoca valori mai tarziu continand o instanta a unui obiect din baza de date

    public function getConnection(){
        $this->conn = null;
        //carch errors or exceptions during the database conection
        try {
            $this->conn = new PDO("mysql:host=".$this->host. ";dbname=" .$this->db_name, // PDO=php data object
                          $this->username,
                          $this->passwoerd);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            // ensures that any database errors are throne as exception
            // makes errors more manageable by throwing exceptions for errors ensued of silent failure
        } catch (PDOException $e) {
            echo "Connection Error:" .$e->getMessage();
            //output an error message
        }
        return $this->conn;
        //return the connection to the pdo instance if the connection is successful else will return null
    }
}
?>