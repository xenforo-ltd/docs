<?php

namespace XF\Cli\Command\Rebuild;

class RebuildThreads extends AbstractRebuildCommand
{
	protected function getRebuildName()
	{
		return 'threads';
	}

	protected function getRebuildDescription()
	{
		return 'Rebuilds thread counters.';
	}

	protected function configureOptions()
	{
		$this->addOption('positions', null, InputOption::VALUE_NONE);
		$this->addOption('ids', null, InputOption::VALUE_REQUIRED | InputOption::VALUE_IS_ARRAY);
	}
}
