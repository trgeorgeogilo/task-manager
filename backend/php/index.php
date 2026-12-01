<?php
$tasks = [
	"Open a bank account",
	"Register a business",
	"Wash dishes"
];
?>
<html>
<head></head>
<body>
	<?php
	echo "<h1>Welcome to php lesson</h1>";
	?>
	<h2>Tasks</h2>
	<ol>
		<?php
		for($i=0;$i<3;$i++){
			echo "<li>".$tasks[$i]."</li>\n";
		}
		?>
	</ol>
</body>
</html>