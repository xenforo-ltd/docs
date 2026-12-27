<?php

namespace XF\Cli\Command\Development;

use XF\Cli\Command\AbstractCommand;

abstract class AbstractExportCommand extends AbstractCommand
{
	protected function configure()
	{
		$contentType = $this->getContentTypeDetails();

		$this
			->setName("xf-dev:export-$contentType[command]")
			->setDescription("Exports $contentType[name] to development files");
	}
}
