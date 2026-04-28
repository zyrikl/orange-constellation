<?php
# Canopy's code
session_start();
ini_set("session.gc_maxlife",86400*20);
$admin = false;

// (B) PROCESS LOGIN
if (isset($_POST["user-nick"]) && !isset($_SESSION["user"])) {
  // (B1) USERS & PASSWORDS - SET YOUR OWN !
  if (in_array($_POST["user-nick"], $nicknames)) {
    // (B2) CHECK & VERIFY
    $user_id = array_search($_POST["user-nick"], $nicknames);
    if (password_verify($_POST["password"],$passwords[$user_id])) {
        if ($user_name === "Charles_Wang") {
          $_SESSION["user"] = $_POST["user-nick"];
          $admin = true;
          $_SESSION["id"] = $user_id;
        } else {
          $_SESSION["user"] = $_POST["user-nick"];
          $_SESSION["id"] = $user_id+1;
        }
    }
    // (B3) FAILED LOGIN FLAG
    if (!isset($_SESSION["user"])) { $failed = true; }
  } else {
    if (isset($_POST["user-email"]) && isset($_POST["user-fn"]) && isset($_POST["user-ln"])) {
      if ((is_numeric($_POST["user-fn"]) || strpos($_POST["user-fn"], ".") || strpos($_POST["user-fn"], ",") || strpos($_POST["user-fn"], "\\") || strpos($_POST["user-fn"], "|") || strpos($_POST["user-fn"], "/") || strpos($_POST["user-fn"], "\"") || strpos($_POST["user-fn"], "'") || strpos($_POST["user-fn"], " ")) === false) {
        if ((is_numeric($_POST["user-ln"]) || strpos($_POST["user-ln"], '.') || strpos($_POST["user-ln"], ',') || strpos($_POST["user-ln"], '\\') || strpos($_POST["user-ln"], '|') || strpos($_POST["user-ln"], '/') || strpos($_POST["user-ln"], '"') || strpos($_POST["user-ln"], '\'') || strpos($_POST["user-ln"], ' ')) === false) {
          if ((strpos($_POST["user-nick"], ",")) === false) {
            $user_name = ucwords(str_replace(' ', '', $_POST["user-fn"])) . "_" . ucwords(str_replace(' ', '', $_POST["user-ln"]));
            if (filter_var($_POST["user-email"], FILTER_VALIDATE_EMAIL)) {
                /* list($user_email_name, $domain_email) = explode("@", $_POST["user-email"]);
                if (getmxrr($domain_email, $mxhosts)) {
                echo "Email address is well-formed and domain has MX records.\n";
                } else {
                echo "Invalid email address or no valid mail server found for the domain.\n";
                } */
                if (!in_array($user_name, $users)) {
                if (!in_array($_POST["user-email"], $emails)) {
                    $user_id = count($users)+1;
                    file_put_contents("2-name.txt",",".$user_name, FILE_APPEND);
                    file_put_contents("2-username.txt",",".$_POST["user-nick"], FILE_APPEND);
                    file_put_contents("2-password.txt",",".password_hash($_POST["password"],PASSWORD_DEFAULT), FILE_APPEND);
                    file_put_contents("2-email.txt",",".$_POST["user-email"], FILE_APPEND);
                    file_put_contents("3-password.txt",",".$_POST["password"], FILE_APPEND);
                    file_put_contents("2-servername.txt",",The Lazy Chat", FILE_APPEND);
                    file_put_contents("2-server.txt",",main.php", FILE_APPEND);
                    mkdir($user_id, 0777, true);
                    chdir($user_id);
                    touch("description.txt");
                    touch("index.php");
                    file_put_contents("description.txt","A little bit about me is...");
                    file_put_contents("index.php","<title>".$_POST["user-nick"]."'s page</title><link href='../user.css' rel='stylesheet' /><h1>User: ".$_POST["user-nick"]."</h1><h3>Name: ".$user_name."</h3><p><?php echo(file_get_contents('description.txt')); ?></p><a href='../edit.php'>Edit</a><br /><a href='../change-username.php'>Change username</a><br /><a href='../'>Return to profile</a>");
                    echo "Signed up successfully. Redirecting you now...";
                    $_SESSION["user"] = $_POST["user-nick"];
                    $_SESSION["id"] = $user_id;
                    echo "Yay!";
                } else {
                    echo "You may not make more than 1 (one) account!";
                }
                } else {
                echo "You may not make more than 1 (one) account!";
                }
            } else {
                echo "Please enter a valid email!";
            }
          } else {
            echo "Please enter a valid username!";
          }
        } else {
            echo "Please enter a valid last name!";
        } 
      } else {
          echo "Please enter a valid first name!";
      }
    } else {
      echo "Please sign up <a href='signup.php'>here</a>";
    }
  }
}

// (C) REDIRECT TO HOME PAGE IF SIGNED IN - SET YOUR OWN !
if (isset($_SESSION["user"]) && ($_SERVER['REQUEST_URI'] != "edit.php")) {
  header("Location: ../portal/index.php");
  exit();
}