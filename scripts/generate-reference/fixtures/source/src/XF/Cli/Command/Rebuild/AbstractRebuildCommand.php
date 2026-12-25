<?php

namespace XF\Cli\Command\Rebuild;

use XF\Cli\Command\AbstractCommand;

abstract class AbstractRebuildCommand extends AbstractCommand
{
	abstract protected function getRebuildName();

	protected function configureOptions()
	{
		return;
	}

	protected function configure()
	{
		$this
			->setName('xf-rebuild:' . $this->getRebuildName())
			->setDescription($this->getRebuildDescription())
			->addOption('batch', 'b', InputOption::VALUE_REQUIRED, 'Batch size.', 500);

		$this->configureOptions();
	}
}
