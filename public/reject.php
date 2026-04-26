<?php
header("Content-Type: text/html; charset=utf-8");
?>
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <title>Отзыв отклонён</title>
  <style>
    body {
      background: #1a1a1a;
      color: #fff;
      font-family: Arial, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
      margin: 0;
    }
    .box {
      background: #252525;
      padding: 40px;
      border-radius: 16px;
      border: 1px solid #444;
      text-align: center;
      max-width: 400px;
    }
    .title {
      font-size: 24px;
      margin-bottom: 10px;
      color: #c8f03c;
    }
    .text {
      font-size: 16px;
      color: #ccc;
    }
  </style>
</head>
<body>
  <div class="box">
    <div class="title">Отзыв отклонён</div>
    <div class="text">Отзыв не был опубликован и не добавлен на сайт.</div>
  </div>
</body>
</html>
