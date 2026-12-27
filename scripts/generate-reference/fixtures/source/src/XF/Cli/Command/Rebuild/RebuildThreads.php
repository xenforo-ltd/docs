<?php

namespace XF\Cli\Command\Rebuild;

class RebuildThreads extends AbstractRebuildCommand
{
	protected $type = 'Thread';

	protected function getRebuildName()
	{
		return 'threads';
	}

	protected function getRebuildDescription()
	{
		$typeLower = strtolower($this->type);

		return "Rebuilds {$typeLower} counters. {$this->type} only.";
	}

	protected function configureOptions()
	{
		$this->addOption('positions', null, InputOption::VALUE_NONE);
		$this->addOption('ids', null, InputOption::VALUE_REQUIRED | InputOption::VALUE_IS_ARRAY);
	}
}
