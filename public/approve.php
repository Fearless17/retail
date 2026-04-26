<?php
$name = $_GET["name"];
$rating = $_GET["rating"];
$text = $_GET["text"];

$reviews = json_decode(file_get_contents("reviews.json"), true);

$reviews[] = [
  "name" => $name,
  "rating" => intval($rating),
  "text" => $text
];

file_put_contents("reviews.json", json_encode($reviews, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));

echo "Отзыв опубликован";
