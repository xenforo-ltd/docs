<?php

namespace XF\Template\Compiler\Tag;

class CheckBoxRow extends AbstractTag
{
	public function compile(Tag $tag, Compiler $compiler, array $context)
	{
		$tag->assertAttribute('name')
			->assertEmpty();

		if ($tag->name === 'checkboxrow')
		{
			$tag->assertAttribute('label');
		}

		return $this->compileBox($tag, $compiler, $context);
	}

	protected function compileBox(Tag $tag, Compiler $compiler, array $context)
	{
		$tag->assertAttribute('value');

		return '';
	}
}
