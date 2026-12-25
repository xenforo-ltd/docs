<?php

namespace XF\Template;

class Compiler
{
	protected $defaultTags = [
		'checkbox' => 'CheckBoxRow',
		'checkboxrow' => 'CheckBoxRow',
		'if' => 'IfTag',
	];

	protected $defaultFunctions = [
		'empty' => 'EmptyFn',
		'phrase' => 'Phrase',
	];
}
