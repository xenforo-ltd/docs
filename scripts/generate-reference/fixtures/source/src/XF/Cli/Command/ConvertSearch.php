<?php

namespace XF\Cli\Command;

class ConvertSearch extends AbstractCommand
{
	/**
	 * @var string
	 */
	protected static $defaultDescription = 'Converts the search index';

	protected function configure(): void
	{
		$this->setName('xf:convert-search');
	}
}
