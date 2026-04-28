<?php
    session_start();

    if (isset($_POST["logout"])) {
        session_destroy();
        unset($_SESSION);
    }

    if (!isset($_SESSION["username"])) {
        header("Location: index.php");
        exit();
    }
?>