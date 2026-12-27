<?php

namespace XF\BbCode;

class RuleSet
{
	public function addDefaultTags()
	{
		$this->addTag('b', ['hasOption' => false]);
		$this->addTag('quote', []);
		$this->addTag('url', []);
	}
}
