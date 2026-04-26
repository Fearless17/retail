<?php
$data = json_decode(file_get_contents("php://input"), true);

$name = $data["name"];
$rating = $data["rating"];
$text = $data["text"];

$to = "milena.kremis@gmail.com";
$subject = "Новый отзыв на модерацию";

$approve = "https://argusprotect.ru/approve.php?name=" . urlencode($name) . "&rating=$rating&text=" . urlencode($text);
$reject = "https://argusprotect.ru/reject.php";

$message = "
Новый отзыв:

Имя: $name
Рейтинг: $rating
Текст: $text

Действия:
Опубликовать: $approve
Отклонить: $reject
";

mail($to, $subject, $message);

echo "OK";
