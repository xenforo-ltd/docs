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

		foreach ($tag->children AS $child)
		{
			if ($this->isNamedTag($child, ['option', 'if']))
			{
				$this->compileOptionChildren($child->children, $compiler, $context);
			}
		}

		return '';
	}

	protected function compileOptionChildren(array $children, Compiler $compiler, array $context)
	{
		foreach ($children AS $child)
		{
			if ($this->isNamedTag($child, 'dependent'))
			{
				continue;
			}
		}
	}
}
